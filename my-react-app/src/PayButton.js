function PayButton() {
    const handlePay = () => {
      var options = {
        key: "YOUR_PUBLIC_KEY", // From dashboard
        amount: 50000, // in paise (₹500)
        currency: "INR",
        name: "My Shop",
        description: "Test Transaction",
        handler: function (response) {
          alert("Payment ID: " + response.razorpay_payment_id);
        },
        prefill: {
          name: "Kashish",
          email: "test@example.com",
          contact: "9999999999"
        }
      };
      var rzp = new window.Razorpay(options);
      rzp.open();
    };
    return <button onClick={handlePay}>Pay ₹500</button>;
  }
  export default PayButton;
  