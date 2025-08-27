export default function HoneyCard({ title, image }) {
  return (
    <div className="bg-yellow-50 p-4 rounded-lg shadow-lg flex flex-col items-center">
      <img src={image} alt={title} className="w-40 h-40 object-cover rounded-lg mb-2" />
      <h3 className="text-xl font-semibold text-yellow-800">{title}</h3>
    </div>
  )
}
