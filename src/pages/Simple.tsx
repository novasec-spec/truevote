export default function Simple({ title, body }: { title: string; body: string }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-4">{title}</h1>
      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{body}</p>
    </div>
  )
}
