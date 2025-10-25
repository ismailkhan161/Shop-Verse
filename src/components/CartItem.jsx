export default function CartItem({ item, onRemove, onUpdate }) {
  return (
    <div className="flex gap-4 items-center border-b py-3">
      <img
        src={item.image}
        alt={item.title}
        className="w-20 h-20 object-contain"
      />
      <div className="flex-1">
        <h4 className="font-semibold text-sm">{item.title}</h4>
        <p className="text-gray-600 text-sm">${item.price}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdate(item.id, item.qty - 1)}
          className="px-2 py-1 border rounded"
        >
          -
        </button>
        <span>{item.qty}</span>
        <button
          onClick={() => onUpdate(item.id, item.qty + 1)}
          className="px-2 py-1 border rounded"
        >
          +
        </button>
      </div>

      <p className="w-16 text-right">${(item.qty * item.price).toFixed(2)}</p>
      <button onClick={() => onRemove(item.id)} className="text-red-600 ml-2">
        Delete
      </button>
    </div>
  );
}
