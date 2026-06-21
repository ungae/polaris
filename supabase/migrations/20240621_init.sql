-- Supabase migration: initial schema

-- Enable pgcrypto for uuid generation
create extension if not exists "pgcrypto";

-- Users table
create table public.users (
    id uuid primary key default gen_random_uuid(),
    name varchar(255) not null,
    email varchar(255) unique not null,
    reputation integer default 0
);

-- Questions table
create table public.questions (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    category varchar(100) not null,
    deadline timestamptz not null,
    locked boolean default false,
    ai_summary text
);

-- Predictions (aggregated)
create table public.predictions (
    id uuid primary key default gen_random_uuid(),
    question_id uuid references public.questions(id) on delete cascade,
    choice varchar(3) check (choice in ('YES','NO')),
    count integer default 0,
    unique (question_id, choice)
);

-- User predictions
create table public.user_predictions (
    id uuid primary key default gen_random_uuid(),
    question_id uuid references public.questions(id) on delete cascade,
    user_id uuid references public.users(id) on delete cascade,
    prediction varchar(3) check (prediction in ('YES','NO')),
    confidence integer check (confidence >= 0 and confidence <= 100),
    unique (question_id, user_id)
);

-- Trigger to keep aggregated counts in sync
create or replace function public.update_prediction_counts()
returns trigger language plpgsql as $$
begin
    if (tg_op = 'INSERT' or tg_op = 'UPDATE') then
        update public.predictions set count = count + 1 where question_id = NEW.question_id and choice = NEW.prediction;
    elsif (tg_op = 'DELETE') then
        update public.predictions set count = count - 1 where question_id = OLD.question_id and choice = OLD.prediction;
    end if;
    return null;
end;
$$;

create trigger trg_user_predictions after insert or update or delete on public.user_predictions
for each row execute function public.update_prediction_counts();
