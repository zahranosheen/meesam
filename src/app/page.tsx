export default function SimplePage() {
  return (
    <div className="text-center space-y-16">
      {/* Home Section */}
      <section>
        <h1 className="text-4xl font-bold mb-2">Welcome to TimeZone Clocks</h1>
        <p className="text-lg mb-4">
          Stylish and reliable clocks for every home and office.
        </p>
        <img
          src="https://images.unsplash.com/photo-1501139083538-0139583c060f"
          alt="Clock"
          className="mx-auto w-64 rounded-lg shadow"
        />
      </section>

      {/* About Section */}
      <section>
        <h2 className="text-2xl font-bold mb-2">About Us</h2>
        <p className="max-w-xl mx-auto text-lg">
          At <span className="font-semibold">TimeZone Clocks</span>, we bring
          you classic and modern clocks that combine design and precision. Our
          mission is to make every moment stylish and accurate.
        </p>
      </section>

      {/* Contact Section */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
        <p>Email: support@timezoneclocks.com</p>
        <p>Phone: +92 300 9876543</p>
        <p>Address: 123 Time Street, Clock City</p>
      </section>
    </div>
  );
}
