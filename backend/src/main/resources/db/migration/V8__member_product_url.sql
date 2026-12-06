ALTER TABLE members ADD COLUMN product_url VARCHAR(800);
UPDATE members SET product_url = 'https://example.invalid/pending' WHERE product_url IS NULL;
ALTER TABLE members ALTER COLUMN product_url SET NOT NULL;
