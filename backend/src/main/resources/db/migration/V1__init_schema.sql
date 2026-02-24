-- ═══════════════════════════════════════════════════════════════════════════════
-- Village des Valeurs — Full Database Schema
-- Migration: V1 — Initial Schema
-- ═══════════════════════════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- ─── Helper: auto-update updated_at ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- ════════════════════════════════════════════════════════════════════════════
-- USERS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255)  NOT NULL UNIQUE,
    password        VARCHAR(255)  NOT NULL,
    first_name      VARCHAR(100)  NOT NULL,
    last_name       VARCHAR(100)  NOT NULL,
    role            VARCHAR(50)   NOT NULL DEFAULT 'CUSTOMER',
    language        VARCHAR(10)   NOT NULL DEFAULT 'FR',
    membership_number VARCHAR(50) UNIQUE,
    member_since    DATE,
    is_active       BOOLEAN       NOT NULL DEFAULT TRUE,
    is_email_verified BOOLEAN     NOT NULL DEFAULT FALSE,
    loyalty_points  INTEGER       NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_users_role CHECK (role IN ('CUSTOMER','EMPLOYEE','MANAGER','ADMIN','SUPER_ADMIN')),
    CONSTRAINT chk_users_language CHECK (language IN ('FR','EN'))
);

CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_membership_number ON users (membership_number);
CREATE INDEX idx_users_role ON users (role);

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- ADDRESSES
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE addresses (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    street      VARCHAR(255) NOT NULL,
    city        VARCHAR(100) NOT NULL,
    province    VARCHAR(50)  NOT NULL,
    postal_code VARCHAR(20)  NOT NULL,
    country     VARCHAR(100) NOT NULL DEFAULT 'Canada',
    is_default  BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_addresses_user_id ON addresses (user_id);

CREATE TRIGGER trg_addresses_updated_at
    BEFORE UPDATE ON addresses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- STORES
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE stores (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_fr           VARCHAR(255) NOT NULL,
    name_en           VARCHAR(255) NOT NULL,
    address           VARCHAR(255) NOT NULL,
    city              VARCHAR(100) NOT NULL,
    province          VARCHAR(50)  NOT NULL,
    phone             VARCHAR(20),
    accepts_donations BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_stores_updated_at
    BEFORE UPDATE ON stores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- EMPLOYEES
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE employees (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id    UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    matricule  VARCHAR(50) NOT NULL UNIQUE,
    store_id   UUID        REFERENCES stores(id),
    department VARCHAR(100),
    hired_at   DATE        NOT NULL,
    is_active  BOOLEAN     NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_employees_user_id   ON employees (user_id);
CREATE INDEX idx_employees_matricule ON employees (matricule);

CREATE TRIGGER trg_employees_updated_at
    BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- COUPONS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE coupons (
    id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code                 VARCHAR(50)    NOT NULL UNIQUE,
    type                 VARCHAR(30)    NOT NULL,   -- DONATION_REWARD | PROMOTIONAL
    discount_type        VARCHAR(20)    NOT NULL,   -- PERCENT | FIXED
    discount_value       DECIMAL(10,2)  NOT NULL,
    expires_at           TIMESTAMPTZ,
    used_at              TIMESTAMPTZ,
    is_used              BOOLEAN        NOT NULL DEFAULT FALSE,
    assigned_to_user_id  UUID           REFERENCES users(id),
    created_at           TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    updated_at           TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_coupons_type CHECK (type IN ('DONATION_REWARD','PROMOTIONAL')),
    CONSTRAINT chk_coupons_discount_type CHECK (discount_type IN ('PERCENT','FIXED'))
);

CREATE INDEX idx_coupons_code ON coupons (code);
CREATE INDEX idx_coupons_user ON coupons (assigned_to_user_id);

CREATE TRIGGER trg_coupons_updated_at
    BEFORE UPDATE ON coupons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- DONATIONS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE donations (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id       UUID        NOT NULL REFERENCES users(id),
    donated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    coupon_generated  BOOLEAN     NOT NULL DEFAULT FALSE,
    coupon_id         UUID        REFERENCES coupons(id),
    store_id          UUID        REFERENCES stores(id),
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_donations_customer_id ON donations (customer_id);

CREATE TRIGGER trg_donations_updated_at
    BEFORE UPDATE ON donations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- PRODUCTS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE products (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku                 VARCHAR(50)   NOT NULL UNIQUE,
    title_fr            VARCHAR(500)  NOT NULL,
    title_en            VARCHAR(500)  NOT NULL,
    description_fr      TEXT,
    description_en      TEXT,
    department          VARCHAR(50)   NOT NULL,
    category            VARCHAR(50)   NOT NULL,
    price               DECIMAL(10,2) NOT NULL,
    tag_color           VARCHAR(20)   NOT NULL,
    tag_day_added       VARCHAR(20)   NOT NULL,
    employee_matricule  VARCHAR(50),
    size                VARCHAR(20),
    size_type           VARCHAR(20)   NOT NULL DEFAULT 'N_A',
    condition_grade     VARCHAR(20)   NOT NULL,
    status              VARCHAR(20)   NOT NULL DEFAULT 'AVAILABLE',
    video_url           VARCHAR(1000),
    thumbnail_url       VARCHAR(1000),
    is_online_only      BOOLEAN       NOT NULL DEFAULT FALSE,
    view_count          INTEGER       NOT NULL DEFAULT 0,
    added_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    search_vector       TSVECTOR,
    CONSTRAINT chk_products_department CHECK (department IN (
        'MEN','WOMEN','CHILDREN','SHOES','BOOKS','JEWELRY','BEDDING','FURNITURE','HOUSEHOLD','OTHER'
    )),
    CONSTRAINT chk_products_status CHECK (status IN ('AVAILABLE','RESERVED','SOLD','REMOVED')),
    CONSTRAINT chk_products_condition CHECK (condition_grade IN ('EXCELLENT','GOOD','FAIR')),
    CONSTRAINT chk_products_size_type CHECK (size_type IN ('CLOTHING','SHOE_MENS','SHOE_WOMENS','SHOE_KIDS','N_A')),
    CONSTRAINT chk_products_tag_color CHECK (tag_color IN ('SILVER_S','PURPLE_P','BLUE_B','GREEN_G','ORANGE_O','YELLOW_Y'))
);

CREATE INDEX idx_products_status       ON products (status);
CREATE INDEX idx_products_department   ON products (department);
CREATE INDEX idx_products_tag_color    ON products (tag_color);
CREATE INDEX idx_products_added_at     ON products (added_at DESC);
CREATE INDEX idx_products_price        ON products (price);
CREATE INDEX idx_products_search       ON products USING GIN (search_vector);

-- Full-text search trigger (French + English combined)
CREATE OR REPLACE FUNCTION products_search_vector_update()
RETURNS TRIGGER AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('french',  COALESCE(NEW.title_fr, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.title_en, '')), 'A') ||
        setweight(to_tsvector('french',  COALESCE(NEW.description_fr, '')), 'B') ||
        setweight(to_tsvector('english', COALESCE(NEW.description_en, '')), 'B');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_products_search_vector
    BEFORE INSERT OR UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION products_search_vector_update();

CREATE TRIGGER trg_products_updated_at
    BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- PRODUCT DISCOUNTS (Tag-Color Rotation Schedule)
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE product_discounts (
    id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    applicable_color      VARCHAR(20)   NOT NULL,
    applicable_day_of_week INTEGER      NOT NULL,  -- 1=Sunday … 7=Saturday
    discount_percent      DECIMAL(5,2)  NOT NULL,
    is_active             BOOLEAN       NOT NULL DEFAULT TRUE,
    created_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_pd_day CHECK (applicable_day_of_week BETWEEN 1 AND 7),
    CONSTRAINT chk_pd_color CHECK (applicable_color IN ('SILVER_S','PURPLE_P','BLUE_B','GREEN_G','ORANGE_O','YELLOW_Y')),
    UNIQUE (applicable_color, applicable_day_of_week)
);

CREATE TRIGGER trg_product_discounts_updated_at
    BEFORE UPDATE ON product_discounts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- ORDERS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE orders (
    id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id               UUID          NOT NULL REFERENCES users(id),
    status                    VARCHAR(20)   NOT NULL DEFAULT 'PENDING',
    total_amount              DECIMAL(10,2) NOT NULL,
    discount_amount           DECIMAL(10,2) NOT NULL DEFAULT 0,
    coupon_amount             DECIMAL(10,2) NOT NULL DEFAULT 0,
    final_amount              DECIMAL(10,2) NOT NULL,
    stripe_payment_intent_id  VARCHAR(255),
    shipping_address_id       UUID          REFERENCES addresses(id),
    coupon_id                 UUID          REFERENCES coupons(id),
    created_at                TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at                TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_orders_status CHECK (
        status IN ('PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED','REFUNDED')
    )
);

CREATE INDEX idx_orders_customer_id ON orders (customer_id);
CREATE INDEX idx_orders_status      ON orders (status);
CREATE INDEX idx_orders_created_at  ON orders (created_at DESC);

CREATE TRIGGER trg_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- ORDER ITEMS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE order_items (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id            UUID          NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id          UUID          NOT NULL REFERENCES products(id),
    price_at_purchase   DECIMAL(10,2) NOT NULL,
    quantity            INTEGER       NOT NULL DEFAULT 1,
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_order_items_quantity CHECK (quantity = 1)  -- Second-hand: always 1
);

CREATE INDEX idx_order_items_order_id   ON order_items (order_id);
CREATE INDEX idx_order_items_product_id ON order_items (product_id);


-- ════════════════════════════════════════════════════════════════════════════
-- SUPPORT TICKETS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE support_tickets (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID         NOT NULL REFERENCES users(id),
    subject     VARCHAR(500) NOT NULL,
    status      VARCHAR(20)  NOT NULL DEFAULT 'OPEN',
    category    VARCHAR(50)  NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_tickets_status   CHECK (status   IN ('OPEN','IN_PROGRESS','RESOLVED','CLOSED')),
    CONSTRAINT chk_tickets_category CHECK (category IN ('DISCOUNT_INQUIRY','ORDER_ISSUE','PRODUCT_QUESTION','OTHER'))
);

CREATE INDEX idx_support_tickets_customer_id ON support_tickets (customer_id);
CREATE INDEX idx_support_tickets_status      ON support_tickets (status);

CREATE TRIGGER trg_support_tickets_updated_at
    BEFORE UPDATE ON support_tickets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ════════════════════════════════════════════════════════════════════════════
-- SUPPORT MESSAGES
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE support_messages (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id    UUID        NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    sender_id    UUID        NOT NULL REFERENCES users(id),
    message      TEXT        NOT NULL,
    is_from_admin BOOLEAN    NOT NULL DEFAULT FALSE,
    sent_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_support_messages_ticket_id ON support_messages (ticket_id);


-- ════════════════════════════════════════════════════════════════════════════
-- AUDIT LOGS
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE audit_logs (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         REFERENCES users(id),
    action      VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id   VARCHAR(255),
    old_value   TEXT,
    new_value   TEXT,
    ip_address  VARCHAR(50),
    timestamp   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user_id ON audit_logs (user_id);
CREATE INDEX idx_audit_logs_entity  ON audit_logs (entity_type, entity_id);
CREATE INDEX idx_audit_logs_ts      ON audit_logs (timestamp DESC);
