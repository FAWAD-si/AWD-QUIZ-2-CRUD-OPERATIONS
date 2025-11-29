// ServiceCard.jsx
export default function ServiceCard({ title, desc, Icon }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
      <div className="flex justify-center mb-4">
        <Icon className="h-12 w-12 text-blue-950" />
      </div>
      <h3 className="text-xl font-semibold text-blue-900 mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
