const assert=require('node:assert/strict');
const {test,after}=require('node:test');
const handler=require('../api/app');
const originalFetch=global.fetch,originalDateNow=Date.now,env={...process.env};
Date.now=()=>Date.parse('2027-01-31T15:00:00Z');
Object.assign(process.env,{SUPABASE_URL:'https://test.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'service-secret',SUPABASE_PUBLISHABLE_KEY:'public-key',ADMIN_EMAIL:'admin@test.example'});
after(()=>{global.fetch=originalFetch;Date.now=originalDateNow;process.env=env;});
const user={id:'11111111-1111-4111-8111-111111111111',email:'agent@test.example',email_confirmed_at:'2026-01-01'};
const id='33333333-3333-4333-8333-333333333333';
async function request(action,{body,method=body?'POST':'GET',cookie='__Host-carloan-agent=access-token',origin='https://carloanmalaysia.vercel.app',authorization,native=false,id:queryID}={}){
  const req=native?new (require('node:http').IncomingMessage)(new (require('node:net').Socket)()):{};
  Object.assign(req,{query:{action,id:queryID},method,body,headers:{origin,cookie,authorization,'content-type':'application/json'}});
  const res={headers:{},setHeader(k,v){this.headers[k]=v;},status(code){this.code=code;return this;},json(data){this.data=data;return this;}};
  await handler(req,res);return res;
}
test('anonymous calculator remains public; PRO requires separate agent session, not admin cookie',async()=>{
  global.fetch=()=>{throw new Error('No upstream expected');};
  assert.equal((await request('config',{cookie:''})).code,200);
  for(const action of ['pro-session','pro-cases','pro-appointments','pro-history','pro-realtime','admin-realtime'])assert.equal((await request(action,{cookie:''})).code,401);
});
test('agent login and registration use password auth and HttpOnly cookies, never admin grants',async()=>{
  global.fetch=async(url,opts)=>{assert.ok(url.includes('grant_type=password'));assert.equal(opts.headers.apikey,'public-key');return new Response(JSON.stringify({access_token:'access-token',refresh_token:'refresh-token',user}));};
  const res=await request('pro-login',{body:{email:user.email,password:'password123'}});assert.equal(res.code,200);assert.ok(res.headers['Set-Cookie'].every(c=>c.includes('HttpOnly; Secure; SameSite=Strict')&&!c.includes('carloan-admin')));assert.deepEqual(res.data,{email:user.email});
  assert.equal((await request('pro-login',{body:{email:user.email,password:'short'}})).code,400);
  assert.equal((await request('pro-register',{body:{email:user.email,password:'password123'}})).code,400);
  const calls=[];global.fetch=async(url,opts)=>{calls.push(url);const body=JSON.parse(opts.body);if(url.includes('/rpc/car_save_download'))return new Response('true');if(url.endsWith('/auth/v1/admin/users')){assert.equal(body.email_confirm,true);assert.equal(body.user_metadata.whatsapp,'+60173559147');assert.equal(opts.headers.apikey,'service-secret');return new Response(JSON.stringify(user));}assert.ok(url.includes('grant_type=password'));return new Response(JSON.stringify({access_token:'access-token',refresh_token:'refresh-token',user}));};
  const registered=await request('pro-register',{body:{email:user.email,password:'password123',name:'Agent',phone:'0173559147'}});assert.equal(registered.code,200);assert.deepEqual(registered.data,{email:user.email});assert.equal(registered.headers['Set-Cookie'].length,2);assert.ok(!calls.some(url=>url.includes('/signup')));
  global.fetch=async()=>new Response(JSON.stringify({user:{...user,email_confirmed_at:null}}));
  assert.equal((await request('pro-login',{body:{email:user.email,password:'password123'}})).code,401);
});
test('refresh restores only agent session and no private token is returned',async()=>{
  global.fetch=async url=>{assert.ok(url.includes('grant_type=refresh_token'));return new Response(JSON.stringify({access_token:'new-access',refresh_token:'new-refresh',user}));};
  const res=await request('pro-session',{cookie:'__Host-carloan-agent-refresh=old-refresh'});assert.equal(res.code,200);assert.equal(res.data.email,user.email);assert.ok(!JSON.stringify(res.data).includes('refresh'));assert.equal(res.headers['Set-Cookie'].length,2);assert.ok(res.headers['Set-Cookie'].some(cookie=>cookie.includes('carloan-agent-refresh=')&&cookie.includes('Max-Age=31536000')));
});
test('PRO free access remains active through January 31 Malaysia time and expires at February 1',async t=>{
  global.fetch=async()=>new Response(JSON.stringify(user));
  t.mock.method(Date,'now',()=>Date.parse('2027-01-31T15:59:59Z'));
  const lastMinute=await request('pro-session');assert.equal(lastMinute.code,200);assert.equal(lastMinute.data.active,true);assert.equal(lastMinute.data.freeUntil,'2027-01-31');
  t.mock.method(Date,'now',()=>Date.parse('2027-01-31T16:00:00Z'));
  const expired=await request('pro-session');assert.equal(expired.code,200);assert.equal(expired.data.active,false);
  assert.equal((await request('pro-cases')).code,403);
});
test('duplicate registration tells the user to login or use another email without creating a session',async()=>{
  let valid=true,writes=0;
  global.fetch=async(url,opts)=>{
    if(url.includes('/rpc/car_save_download'))return new Response('true');
    if(url.endsWith('/auth/v1/admin/users')){writes++;return new Response(JSON.stringify({error_code:'email_exists'}),{status:422});}
    assert.ok(url.includes('grant_type=password'));
    return valid?new Response(JSON.stringify({access_token:'access-token',refresh_token:'refresh-token',user})):new Response(JSON.stringify({error_code:'invalid_credentials'}),{status:400});
  };
  const body={email:user.email,password:'password123',name:'Agent',phone:'0173559147'};
  const retry=await request('pro-register',{body});assert.equal(retry.code,409);assert.ok(!retry.headers['Set-Cookie']);assert.equal(writes,1);
  valid=false;const denied=await request('pro-register',{body});assert.equal(denied.code,409);assert.equal(denied.data.error,'Emel ini sudah pernah berdaftar. Sila login atau daftar semula dengan email berbeza.');assert.ok(!denied.headers['Set-Cookie']);
});
test('invalid refresh cookie is cleared instead of being repeatedly retried',async()=>{
  global.fetch=async()=>new Response(JSON.stringify({error_code:'refresh_token_not_found'}),{status:400});
  const denied=await request('pro-session',{cookie:'__Host-carloan-agent-refresh=expired-token'});assert.equal(denied.code,401);assert.ok(denied.headers['Set-Cookie'].every(cookie=>cookie.includes('Max-Age=0')));
});
test('PRO REST reads use verified user JWT and public key so RLS is not bypassed',async()=>{
  global.fetch=async(url,opts)=>{assert.equal(opts.headers.apikey,'public-key');assert.equal(opts.headers.Authorization,'Bearer access-token');return new Response(JSON.stringify(url.endsWith('/auth/v1/user')?user:[]));};
  assert.equal((await request('pro-cases')).code,200);assert.equal((await request('pro-appointments')).code,200);
  assert.equal((await request('admin')).code,401,'agent cookie not global admin session');
});
test('realtime credentials are owner-scoped and never disclose refresh or service keys',async()=>{
  global.fetch=async()=>new Response(JSON.stringify(user));
  const result=await request('pro-realtime');assert.equal(result.code,200);assert.equal(result.data.ownerId,user.id);assert.equal(result.data.accessToken,'access-token');assert.equal(result.headers['Cache-Control'],'private, no-store');assert.ok(!JSON.stringify(result.data).includes('service-secret'));
  const publicResult=await request('public-realtime',{cookie:''});assert.equal(publicResult.code,200);assert.ok(!publicResult.data.accessToken);assert.deepEqual(publicResult.data.subscriptions,[{table:'car_live_signals',filter:'topic=eq.announcements'}]);
  assert.equal((await request('admin-realtime')).code,401,'Agent cookie cannot obtain admin realtime credentials');
});
test('single-record reconciliation validates IDs and retains owner JWT/RLS',async()=>{
  global.fetch=async(url,opts)=>{
    assert.equal(opts.headers.apikey,'public-key');assert.equal(opts.headers.Authorization,'Bearer access-token');
    if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify(user));
    assert.ok(url.includes('&id=eq.'+id));assert.ok(!url.includes('select=*'));return new Response('[]');
  };
  for(const action of ['pro-cases','pro-appointments']){
    assert.equal((await request(action,{id})).code,200);
    assert.equal((await request(action,{id:'bad&owner_id=other'})).code,400);
  }
});
test('tab badges use one owner-scoped aggregate RPC instead of three reads',async()=>{
  const paths=[];global.fetch=async(url,opts)=>{
    assert.equal(opts.headers.apikey,'public-key');assert.equal(opts.headers.Authorization,'Bearer access-token');
    if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify(user));
    paths.push(url);assert.ok(url.endsWith('/rpc/car_agent_counts'));assert.equal(opts.method,'POST');assert.deepEqual(JSON.parse(opts.body),{});
    return new Response(JSON.stringify({case:1200,followup:3,appointment:0}));
  };
  const result=await request('pro-counts');assert.equal(result.code,200);assert.deepEqual(result.data,{case:1200,followup:3,appointment:0});assert.equal(paths.length,1);
  assert.equal((await request('pro-counts',{cookie:''})).code,401);
});
test('case validation, owner assigned server-side and forbidden statuses rejected',async()=>{
  let writes=[];global.fetch=async(url,opts)=>{if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify(user));if(opts.method==='POST')writes.push(JSON.parse(opts.body));return new Response('[]');};
  const body={id,name:'Customer',phone:'0173559147',brand:'Proton',model:'S70',variant:'Lite',color:'White',remark:'Ready',status:'Document collected',owner_id:'attacker'};
  assert.equal((await request('pro-case-save',{body})).code,200);assert.equal(writes[0].owner_id,user.id);assert.equal(writes[0].phone,'+60173559147');
  for(const status of ['Waiting ehakmilik','Grant & roadtax collected','Fake'])assert.equal((await request('pro-case-save',{body:{...body,status}})).code,400);
  assert.equal((await request('pro-case-save',{body:{...body,phone:'123'}})).code,400);
  assert.equal((await request('pro-case-save',{body,origin:'https://evil.test'})).code,403);
});
test('unchanged case and profile saves do not rewrite rows or auth metadata',async()=>{
  const body={id,name:'Agent',phone:'+60173559147',brand:'Proton',model:'S70',variant:'Lite',color:'White',remark:'Ready',status:'Submission'};
  const writes=[];
  global.fetch=async(url,opts)=>{
    if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify({...user,user_metadata:{name:'Agent',whatsapp:body.phone,carloan_pro:true}}));
    if(url.includes('/rpc/car_save_download'))return new Response('true');
    if(opts.method==='PATCH'||opts.method==='PUT')writes.push(url);
    return new Response(JSON.stringify([{...body,agent_deleted_at:null}]));
  };
  assert.equal((await request('pro-case-save',{body})).code,200);
  assert.equal((await request('pro-profile-save',{body:{id,name:'Agent',phone:body.phone}})).code,200);
  assert.equal(writes.length,0);
});
test('appointment validates timezone, future time and type; cron rejects missing or wrong secret',async(t)=>{
  t.mock.method(Date, 'now', () => Date.parse('2026-11-30T00:00:00Z'));
  let saved;global.fetch=async(url,opts)=>{if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify(user));if(opts.method==='POST')saved=JSON.parse(opts.body);return new Response('[]');};
  const body={id,name:'Customer',phone:'+60123456789',type:'Delivery',starts_at:'2026-12-01T10:00:00+08:00',status:'Scheduled',case_id:''};
  assert.equal((await request('pro-appointment-save',{body})).code,200);assert.equal(saved.starts_at,'2026-12-01T02:00:00.000Z');
  assert.equal((await request('pro-appointment-save',{body:{...body,starts_at:'bad'}})).code,400);
  assert.equal((await request('pro-appointment-save',{body:{...body,starts_at:'2020-01-01'}})).code,400);
  assert.equal((await request('pro-reminders',{body:{},authorization:'Bearer invalid'})).code,401);
  process.env.PRO_REMINDER_SECRET='secret-value';assert.equal((await request('pro-reminders',{body:{},authorization:'Bearer invalid'})).code,401);
});
test('soft deletion requires both confirmations, uses owner JWT and is retry-safe',async()=>{
  let hidden=null,writes=0;
  global.fetch=async(url,opts)=>{
    if(url.endsWith('/auth/v1/user'))return new Response(JSON.stringify(user));
    assert.equal(opts.headers.apikey,'public-key');assert.equal(opts.headers.Authorization,'Bearer access-token');
    assert.notEqual(opts.method,'DELETE');
    if(opts.method==='PATCH'){writes++;hidden=JSON.parse(opts.body).agent_deleted_at;return new Response('');}
    return new Response(JSON.stringify([{id,agent_deleted_at:hidden}]));
  };
  for(const action of ['pro-case-delete','pro-appointment-delete']){
    hidden=null;writes=0;
    assert.equal((await request(action,{body:{id,confirm:true}})).code,400);
    assert.equal((await request(action,{body:{id,confirm:true,confirmAgain:true}})).code,200);
    assert.equal((await request(action,{body:{id,confirm:true,confirmAgain:true}})).code,200);assert.equal(writes,1);
  }
  const body={id,name:'Customer',phone:'0173559147',brand:'Proton',model:'S70',variant:'Lite',status:'Submission'};
  assert.equal((await request('pro-case-save',{body})).code,409);
  global.fetch=async url=>new Response(JSON.stringify(url.endsWith('/auth/v1/user')?user:[]));
  assert.equal((await request('pro-case-delete',{body:{id,confirm:true,confirmAgain:true}})).code,404);
});
test('authenticated profile save synchronizes contact registry and account metadata',async()=>{
  const calls=[];global.fetch=async(url,opts)=>{calls.push({url,opts});return new Response(JSON.stringify(url.endsWith('/auth/v1/user')?user:url.includes('/rpc/')?true:user));};
  assert.equal((await request('agent-profile',{body:{id,name:'Updated agent',phone:'0173559147'}})).code,200);
  const update=calls.find(c=>c.opts.method==='PUT');assert.ok(update.url.endsWith('/'+user.id));assert.equal(JSON.parse(update.opts.body).user_metadata.whatsapp,'+60173559147');
  assert.equal(JSON.parse(calls.find(c=>c.url.includes('/rpc/')).opts.body).whatsapp,'+60173559147');
});
test('profile save preserves native HTTP request headers and refresh-only sessions',async()=>{
  const calls=[];
  global.fetch=async(url,opts)=>{
    calls.push({url,opts});
    if(url.includes('grant_type=refresh_token'))return new Response(JSON.stringify({access_token:'renewed-access',refresh_token:'renewed-refresh',user}));
    return new Response(JSON.stringify(url.endsWith('/auth/v1/user')?user:url.includes('/rpc/')?true:user));
  };
  for(const cookie of ['__Host-carloan-agent=access-token','__Host-carloan-agent-refresh=refresh-only']){
    calls.length=0;
    const res=await request('agent-profile',{native:true,cookie,body:{id,name:'Updated agent',phone:'+60177498085'}});
    assert.equal(res.code,200);assert.equal(res.data.saved,true);
    assert.equal(JSON.parse(calls.find(c=>c.opts.method==='PUT').opts.body).user_metadata.whatsapp,'+60177498085');
    assert.equal(JSON.parse(calls.find(c=>c.url.includes('/rpc/')).opts.body).whatsapp,'+60177498085');
  }
});
test('poster download updates authenticated profile without duplicating contact records',async()=>{
  const snapshot={brand:'Proton',model:'S70',variant:'Lite',loanPeriod:9,inputPrice:100000,rebate:0,extras:0,insurance:0,ncd:0,depositAmount:0,loanAfterDeposit:100000,interestRate:2.5,baseMonthly:100000*1.175/84,selectedMonthly:100000*1.225/108,batteryMonthly:0};
  let calls=[],rejectUpdate=false;
  global.fetch=async(url,opts)=>{
    calls.push({url,opts});
    if(url.includes('grant_type=refresh_token'))return new Response(JSON.stringify({access_token:'renewed-access',refresh_token:'renewed-refresh',user}));
    if(opts.method==='PUT'&&rejectUpdate)return new Response('{}',{status:503});
    return new Response(JSON.stringify(url.endsWith('/auth/v1/user')?user:url.includes('/rpc/')?true:user));
  };
  for(const cookie of ['__Host-carloan-agent=access-token','__Host-carloan-agent-refresh=refresh-only','']){
    calls=[];const res=await request('download-request',{native:true,cookie,body:{id,name:'Poster Agent',phone:'0177498085',snapshot}});
    assert.equal(res.code,200);assert.equal(res.data.saved,true);
    assert.equal(calls.filter(c=>c.url.includes('/rpc/car_save_download')).length,1);
    const update=calls.find(c=>c.opts.method==='PUT');
    if(cookie){assert.equal(JSON.parse(update.opts.body).user_metadata.whatsapp,'+60177498085');assert.equal(JSON.parse(update.opts.body).user_metadata.name,'Poster Agent');}else assert.equal(update,undefined);
  }
  rejectUpdate=true;
  assert.equal((await request('download-request',{native:true,body:{id,name:'Poster Agent',phone:'0177498085',snapshot}})).code,503);
  rejectUpdate=false;
  assert.equal((await request('download-request',{native:true,body:{id,name:'Poster Agent',phone:'0177498085',snapshot}})).code,200);
});
