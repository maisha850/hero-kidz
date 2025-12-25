export const orderInvoiceTemplate = ({ user, items, totalPrice, orderId }) => {
  return `
    <div style="font-family: Arial; padding: 20px">
      <h2>🧾 Order Invoice</h2>
      <img src="https://i.ibb.co.com/spTHD1mQ/image.png" alt="logo" />
      <p>Hello <strong>${user.name}</strong>,</p>

      <p>Thank you for your order. Here are your order details:</p>

      <p><strong>Order ID:</strong> ${orderId}</p>

      <table border="1" cellpadding="8" cellspacing="0">
        <tr>
          <th>Product</th>
          <th>Qty</th>
          <th>Price</th>
        </tr>
        ${items
          .map(
            (item) => `
          <tr>
            <td>${item.title}</td>
            <td>${item.quantity}</td>
            <td>৳${item.price}</td>
          </tr>
        `
          )
          .join("")}
      </table>

      <h3>Total: ৳${totalPrice}</h3>

      <p>We’ll notify you once your order is shipped 🚚</p>

      <p>Thank you,<br/>Your Store Team</p>
    </div>
  `;
};
