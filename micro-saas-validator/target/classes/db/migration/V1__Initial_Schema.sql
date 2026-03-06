CREATE TABLE users (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255),
    password_hash VARCHAR(255) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE user_roles (
    user_id UUID NOT NULL REFERENCES users(id),
    role VARCHAR(50) NOT NULL,
    PRIMARY KEY (user_id, role)
);

CREATE TABLE ideas (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    user_id UUID NOT NULL REFERENCES users(id),
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL
);

CREATE TABLE analysis_results (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    idea_id UUID NOT NULL REFERENCES ideas(id),
    opportunity_score INTEGER NOT NULL,
    trend_score INTEGER NOT NULL,
    competition_score INTEGER NOT NULL,
    gap_score INTEGER NOT NULL,
    uniqueness_score INTEGER NOT NULL,
    verdict VARCHAR(50) NOT NULL,
    swot_analysis JSONB
);
