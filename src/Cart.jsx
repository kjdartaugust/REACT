
function Cart({ cart, onRemove, onDecrease, onIncrease }) {
  if (cart.length === 0) {
    return <p className="text-center mt-10">Cart is empty</p>;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );


  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.map(item => (
        <div
          key={item.product.id}
          className="flex justify-between items-center border-b py-4"
        >
          <div>
            <p className="font-medium">{item.product.title}</p>

            <div className="text-sm text-gray-500 flex items-center gap-3">
              <span>${item.product.price}</span>
              <span>×</span>

              <button
                onClick={() => onDecrease(item.product.id)}
                className="px-2 border"
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => onIncrease(item.product.id)}
                className="px-2 border"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={() => onRemove(item.product.id)}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      ))}
      <p className="mt-6 font-bold">
        Total: ${total.toFixed(2)}
      </p>

    </section>
  );
}

export default Cart;
