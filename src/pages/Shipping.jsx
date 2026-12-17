import InfoPage from "../components/InfoPage";

export default function Shipping() {
  return (
    <InfoPage title="Shipping Information" subtitle="Learn about our shipping process and what to expect.">
      <p>
        <strong>Your Delivery Address</strong><br />
        Please enter your full delivery address at checkout.<br />
        Check that all details are correct so we can send your order to the right place.<br />
        <br />
        <strong>Preparing Your Order</strong><br />
        After payment, we prepare your items for dispatch.<br />
        Custom-made products are completed before shipping,<br />
        so please allow up to 5 days for preparation.<br />
        <br />
        <strong>Shipping Your Order</strong><br />
        Once everything is ready, our team carefully packs your order and sends it<br />
        through a postal service to the address you provided.<br />
        Postal delivery time is additional and depends on the destination and service used.<br />
        <br />
        Thank you for your patience while we prepare your order with care.
      </p>
    </InfoPage>
  );
}