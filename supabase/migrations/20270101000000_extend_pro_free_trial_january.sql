begin;
do $$
declare
  target regprocedure;
  definition text;
begin
  for target in
    select p.oid::regprocedure
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in ('car_claim_followup_push', 'car_reminder_work_due')
  loop
    definition := pg_get_functiondef(target);
    if position('2027-02-01 00:00:00+08' in definition) > 0 then
      continue;
    end if;
    if position('2027-01-01 00:00:00+08' in definition) = 0 then
      raise exception 'Expected the existing PRO reminder cutoff in %', target;
    end if;
    execute replace(definition, '2027-01-01 00:00:00+08', '2027-02-01 00:00:00+08');
  end loop;
end;
$$;
commit;
