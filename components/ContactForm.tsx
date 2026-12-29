
export default function ContactForm() {
  return (
    <form
      action="https://public.herotofu.com/v1/ed8996c0-039e-11f2-9399-c5b88ecdfc79"
      method="post"
      acceptCharset="UTF-8"
      className="space-y-5"
    >
      <div>
        <label htmlFor="name">Your Name</label>
        <input
          type="text"
          id="name"
          name="Name"
          placeholder="John Doe"
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label htmlFor="email">Your Email</label>
        <input
          type="email"
          id="email"
          name="Email"
          placeholder="john@example.com"
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label htmlFor="subject">Subject</label>
        <input
          type="text"
          id="subject"
          name="Subject"
          placeholder="Project inquiry"
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="Message"
          placeholder="Tell me about your project..."
          rows={5}
          required
          className="w-full rounded-lg border p-3"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Send Message
      </button>
    </form>
  );
}
