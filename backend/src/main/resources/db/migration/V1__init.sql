CREATE TABLE admin_users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_sections (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    section_type VARCHAR(40) NOT NULL,
    display_order INTEGER NOT NULL,
    published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE section_translations (
    id BIGSERIAL PRIMARY KEY,
    section_id BIGINT NOT NULL REFERENCES site_sections(id) ON DELETE CASCADE,
    locale VARCHAR(5) NOT NULL,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(500),
    body TEXT NOT NULL,
    cta_label VARCHAR(120),
    cta_href VARCHAR(500),
    UNIQUE(section_id, locale)
);

CREATE TABLE shopping_sites (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    url VARCHAR(500) NOT NULL,
    display_order INTEGER NOT NULL
);

CREATE TABLE rates (
    id BIGSERIAL PRIMARY KEY,
    service_percent NUMERIC(8,2) NOT NULL,
    general_rate_usd NUMERIC(8,2) NOT NULL,
    special_rate_usd NUMERIC(8,2) NOT NULL,
    max_order_usd NUMERIC(8,2) NOT NULL,
    volumetric_factor NUMERIC(10,5) NOT NULL,
    updated_note_lo TEXT NOT NULL,
    updated_note_en TEXT NOT NULL
);

CREATE TABLE inquiries (
    id BIGSERIAL PRIMARY KEY,
    customer_name VARCHAR(160) NOT NULL,
    phone VARCHAR(80) NOT NULL,
    product_url VARCHAR(800) NOT NULL,
    note TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
