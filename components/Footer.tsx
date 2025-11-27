export default function Footer() {
  return (
    <footer className="section mt-24 mb-10 text-textSecondary text-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-mono">? {new Date().getFullYear()} Jeshua David</p>
        <p className="font-mono">Built with React, Tailwind, Three.js, and Framer Motion</p>
      </div>
    </footer>
  )
}
