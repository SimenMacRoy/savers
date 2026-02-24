-- ═══════════════════════════════════════════════════════════════════════════════
-- Village des Valeurs — Seed Data
-- Migration: V2 — Default admin, stores, and tag-color discount schedule
-- ═══════════════════════════════════════════════════════════════════════════════

-- ─── Default SUPER_ADMIN account ─────────────────────────────────────────────
-- Password: Admin1234! (BCrypt strength=12)
-- CHANGE THIS IN PRODUCTION
INSERT INTO users (id, email, password, first_name, last_name, role, language,
                   membership_number, member_since, is_active, is_email_verified, loyalty_points)
VALUES (
    gen_random_uuid(),
    'admin@villagedesvaleurs.ca',
    '$2a$12$XrMqr7kBxiDXxL0bq2LYZO9DHOHLTDNl4sXtgOXBkXTTbD9NKWM2C',
    'Admin',
    'Village',
    'SUPER_ADMIN',
    'FR',
    'SAV-000001',
    CURRENT_DATE,
    TRUE,
    TRUE,
    0
);

-- ─── Sample stores ────────────────────────────────────────────────────────────
INSERT INTO stores (name_fr, name_en, address, city, province, phone, accepts_donations) VALUES
('Village des Valeurs — Montréal Rosemont',   'Village des Valeurs — Montréal Rosemont',   '2111 Rue Beaubien E',        'Montréal',   'QC', '514-555-0101', TRUE),
('Village des Valeurs — Laval',               'Village des Valeurs — Laval',               '3035 Boul. Le Carrefour',    'Laval',      'QC', '450-555-0202', TRUE),
('Village des Valeurs — Longueuil',           'Village des Valeurs — Longueuil',           '1800 Rue Ampère',            'Longueuil',  'QC', '450-555-0303', TRUE),
('Village des Valeurs — Québec Sainte-Foy',  'Village des Valeurs — Québec Sainte-Foy',   '2900 Boul. Laurier',         'Québec',     'QC', '418-555-0404', TRUE),
('Village des Valeurs — Gatineau',            'Village des Valeurs — Gatineau',            '1500 Maloney Blvd E',        'Gatineau',   'QC', '819-555-0505', TRUE),
('Savers — Ottawa',                           'Savers — Ottawa',                           '1725 Merivale Rd',           'Ottawa',     'ON', '613-555-0606', TRUE),
('Savers — Toronto East',                     'Savers — Toronto East',                     '2083 Lawrence Ave E',        'Toronto',    'ON', '416-555-0707', TRUE);


-- ─── Tag-color discount schedule (Village des Valeurs rotation) ───────────────
-- Day mapping: 1=Sunday, 2=Monday, 3=Tuesday, 4=Wednesday, 5=Thursday, 6=Friday, 7=Saturday
-- Colors: SILVER_S, PURPLE_P, BLUE_B, GREEN_G, ORANGE_O, YELLOW_Y
INSERT INTO product_discounts (applicable_color, applicable_day_of_week, discount_percent, is_active) VALUES
-- Sunday
('YELLOW_Y',   1, 50.00, TRUE),
-- Monday
('SILVER_S',   2, 50.00, TRUE),
-- Tuesday
('PURPLE_P',   3, 50.00, TRUE),
-- Wednesday
('BLUE_B',     4, 50.00, TRUE),
-- Thursday
('GREEN_G',    5, 50.00, TRUE),
-- Friday
('ORANGE_O',   6, 50.00, TRUE),
-- Saturday
('SILVER_S',   7, 25.00, TRUE);
