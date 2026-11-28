-- 配信サービスの初期データ登録

INSERT INTO services (service_name)
SELECT 'Netflix'
    WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Netflix'
);

INSERT INTO services (service_name)
SELECT 'Amazon Prime Video'
    WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Amazon Prime Video'
);

INSERT INTO services (service_name)
SELECT 'Disney+'
    WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Disney+'
);

INSERT INTO services (service_name)
SELECT 'ABEMAプレミアム'
    WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'ABEMAプレミアム'
);

INSERT INTO services (service_name)
SELECT 'TVer'
    WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'TVer'
);