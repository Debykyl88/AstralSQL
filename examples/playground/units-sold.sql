SELECT p.name, SUM(i.quantity) AS units_sold
FROM order_items AS i
JOIN products AS p ON p.id = i.product_id
JOIN orders AS o ON o.id = i.order_id
WHERE o.status = 'completed'
GROUP BY p.id, p.name
ORDER BY units_sold DESC, p.id
LIMIT 5;
