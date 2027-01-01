-- Aktif iş ilanlarını getirme
SELECT * FROM jobs WHERE status = 'ACTIVE';

-- Her pozisyonun başvuru sayısını hesaplama
SELECT j.id, j.title, COUNT(a.id) AS application_count
FROM jobs j
LEFT JOIN applications a ON j.id = a.job_id
GROUP BY j.id, j.title;

-- Aşamalara göre aday sayılarını gruplama
SELECT stage, COUNT(DISTINCT a.candidate_id) AS candidate_count
FROM candidates c
JOIN applications a ON c.id = a.candidate_id
GROUP BY stage;

-- Son 30 günde gelen başvuruları listeleme
SELECT * FROM applications a WHERE a.created_at >= NOW() - INTERVAL '30 days';

-- Yaklaşan mülakatları getirme
SELECT * FROM interviews i WHERE i.scheduled_at >= NOW() AND i.scheduled_at <= NOW() + INTERVAL '7 days' AND i.status = 'SCHEDULED'
ORDER BY i.scheduled_at ASC;

-- En fazla başvuru alan iş ilanlarını bulma
SELECT j.id, j.title, COUNT(a.id) AS application_count FROM jobs j
JOIN applications a ON j.id = a.job_id
GROUP BY j.id
ORDER BY COUNT(a.id) DESC;

-- Adayın bütün başvurularını listeleme
SELECT * FROM candidates c 
LEFT JOIN applications a ON c.id = a.candidate_id
LEFT JOIN jobs j ON a.job_id = j.id
WHERE c.id = '11111111-1111-4111-8111-111111111112';

-- Şirkete ait işe alınan aday sayısını hesaplama
SELECT o.id, COUNT(DISTINCT a.candidate_id) AS hired_count
FROM organizations o
JOIN candidates c ON o.id = c.organization_id
JOIN applications a ON c.id = a.candidate_id
WHERE a.stage = 'HIRED'
GROUP BY o.id;