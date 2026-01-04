
function Cart({ cart, onRemove }) {
  if (cart.length === 0) {
    return <p className="text-center mt-10">Cart is empty</p>;
  }

  const total = cart.reduce(
  (sum, item) => sum + item.price,
  0
);


  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.map(item => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-4"
        >
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p>${item.price}</p>
          </div>

          <button
            onClick={() => onRemove(item.id)}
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
