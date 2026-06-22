-- Database schema for Polaris Prediction system

-- Users table
create table users (
    id uuid primary key default uuid_generate_v4(),
    name varchar(255) not null,
    email varchar(255) unique not null,
    reputation integer default 0
);

-- Questions table
create table questions (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    category varchar(100) not null,
    deadline timestamp with time zone not null,
    locked boolean default false,
    ai_summary text
);

-- Predictions (aggregated counts per question and choice)
create table predictions (
    id uuid primary key default uuid_generate_v4(),
    question_id uuid references questions(id) on delete cascade,
    choice varchar(3) check (choice in ('YES','NO')),
    count integer default 0,
    unique (question_id, choice)
);

-- User predictions (individual votes)
create table user_predictions (
    id uuid primary key default uuid_generate_v4(),
    question_id uuid references questions(id) on delete cascade,
    user_id uuid references users(id) on delete cascade,
    prediction varchar(3) check (prediction in ('YES','NO')),
    confidence integer check (confidence >= 0 and confidence <= 100),
    unique (question_id, user_id)
);

-- Trigger to update aggregated counts
create function update_prediction_counts() returns trigger language plpgsql as $$
begin
    if (tg_op = 'INSERT' or tg_op = 'UPDATE') then
        update predictions set count = count + 1 where question_id = NEW.question_id and choice = NEW.prediction;
    elsif (tg_op = 'DELETE') then
        update predictions set count = count - 1 where question_id = OLD.question_id and choice = OLD.prediction;
    end if;
    return null;
end;
$$;

create trigger trg_user_predictions after insert or update or delete on user_predictions
    for each row execute function update_prediction_counts();
-- -------------------------------------------------
-- Table: comments
-- -------------------------------------------------
create table comments (
  id uuid primary key default uuid_generate_v4(),
  question_id uuid references questions(id) not null,
  user_id uuid references users(id) not null,
  content text not null,
  created_at timestamp with time zone default now(),
  parent_id uuid references comments(id)
);
