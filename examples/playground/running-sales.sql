WITH daily AS (
  SELECT DATE(created_at) AS day, SUM(total) AS sales
  FROM orders
  WHERE status = 'completed'
  GROUP BY DATE(created_at)
)
SELECT day, ROUND(sales, 2) AS daily_sales,
       ROUND(SUM(sales) OVER (ORDER BY day), 2) AS running_sales
FROM daily
ORDER BY day;
