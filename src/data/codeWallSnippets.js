// Generic, non-sensitive code snippets used as texture for the CodeWall hero variant.
// They mimic everyday stack code (React, Python, SQL, CSS, JS) but contain no private data.

export const codeWallSnippets = [
  `function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}`,

  `const [items, setItems] = useState([])
const [loading, setLoading] = useState(true)
useEffect(() => {
  fetch('/api/items')
    .then((res) => res.json())
    .then(setItems)
    .finally(() => setLoading(false))
}, [])`,

  `for (let epoch = 1; epoch <= epochs; epoch++) {
  model.train()
  for batch, (x, y) in enumerate(train_loader):
    optimizer.zero_grad()
    loss = criterion(model(x), y)
    loss.backward()
    optimizer.step()
  scheduler.step()
}`,

  `SELECT p.title, COUNT(r.id) AS reviews,
       ROUND(AVG(r.rating), 2) AS avg_rating
FROM projects p
JOIN reviews r ON r.project_id = p.id
GROUP BY p.title
HAVING COUNT(r.id) > 5
ORDER BY avg_rating DESC
LIMIT 10;`,

  `.panel {
  border: 1px solid rgb(var(--hex-panel));
  background-color: rgb(var(--hex-card));
  transition: border-color 0.2s ease;
}
.panel:hover { border-color: rgb(var(--hex-accent)); }`,

  `app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now(),
  })
})`,

  `const memoized = useMemo(
  () => heavyCompute(records, { threshold, sort: 'desc' }),
  [records, threshold]
)`,

  `def clean(df: pd.DataFrame) -> pd.DataFrame:
    df = df.drop_duplicates()
    df['created_at'] = pd.to_datetime(df['created_at'])
    df = df.fillna({'score': df['score'].median()})
    return df[df['score'].notna()]`,

  `const res = await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
  signal: controller.signal,
})
if (!res.ok) throw new Error(\`HTTP \${res.status}\`)`,

  `export default function Card({ title, children }) {
  return (
    <div className="border p-4">
      <h3 className="font-mono text-xs">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  )
}`,
]

export default codeWallSnippets