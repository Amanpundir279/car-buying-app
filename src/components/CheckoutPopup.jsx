// eslint-disable-next-line no-unused-vars
import React from "react";
import { Modal, Button } from "react-bootstrap";

const CheckoutPopup = ({
  // eslint-disable-next-line react/prop-types
  show,
  // eslint-disable-next-line react/prop-types
  handleClose,
  // eslint-disable-next-line react/prop-types
  cartItems = [],
  // eslint-disable-next-line react/prop-types
  totalPrice = 0,
  // eslint-disable-next-line react/prop-types
  handleCheckout,
  // eslint-disable-next-line react/prop-types
  currency = "USD" // set to "INR" if you want rupee
}) => {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
  });

  const handleConfirm = async () => {
    await handleCheckout(); // parent should handle API & return result
    handleClose(); // close modal after checkout (optional - parent can also do it)
  };

  return (
    <div className="checkoutPopup">
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Checkout</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="checkout-items">
              {cartItems.map((item) => {
                const key = item.prodId ?? item.id ?? `${item.name}-${Math.random()}`;
                const name = item.name ?? item.productName ?? "Unnamed product";
                const qty = item.quantity ?? 1;
                const price = Number(item.price ?? 0);
                const imageUrl = item.imageUrl ?? item.imagePath ?? "";

                return (
                  <div
                    key={key}
                    className="checkout-item"
                    style={{ display: "flex", marginBottom: "10px", alignItems: "center" }}
                  >
                    <img
                      src={imageUrl}
                      alt={name}
                      className="cart-item-image"
                      style={{ width: "150px", marginRight: "10px", objectFit: "cover" }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/150?text=No+Image";
                      }}
                    />
                    <div>
                      <b>
                        <p style={{ margin: 0 }}>{name}</p>
                      </b>
                      <p style={{ margin: "4px 0" }}>Quantity: {qty}</p>
                      <p style={{ margin: "4px 0" }}>
                        Price: {formatter.format(price * qty)}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div style={{ textAlign: "center", marginTop: "1rem" }}>
                <h5 style={{ color: "black", fontSize: "1.1rem", fontWeight: "700" }}>
                  Total: {formatter.format(totalPrice)}
                </h5>
              </div>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>

          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={cartItems.length === 0}
            aria-label="Confirm purchase"
          >
            Confirm Purchase
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CheckoutPopup;