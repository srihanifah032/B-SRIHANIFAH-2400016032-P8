// src/pages/Contact.jsx
export default function Contact() {
  return (
    <section id="contact" className="text-center container mx-auto px-6 py-12">
      <h2 className="text-3xl font-semibold text-blue-600 mb-10">Hubungi Saya</h2>
      <div className="flex flex-col md:flex-row justify-center gap-10">
        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center w-64">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
              d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
          <h3 className="font-semibold">Email</h3>
          <a href="mailto:2400016032@webmail.uad.ac.id" className="text-blue-600 hover:underline">
            2400016032@webmail.uad.ac.id
          </a>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center w-64">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.517 4.55a1 1 0 01-.272 1.027l-2.012 2.012a11.042 11.042 0 005.516 5.516l2.012-2.012a1 1 0 011.027-.272l4.55 1.517a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <h3 className="font-semibold">WhatsApp</h3>
          <a href="https://wa.me/62895322443149" className="text-blue-600 hover:underline">
            +62 895322443149
          </a>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center w-64">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M12 22s8-7.582 8-12A8 8 0 104 10c0 4.418 8 12 8 12z" />
          </svg>
          <h3 className="font-semibold">Lokasi</h3>
          <p>Yogyakarta, Indonesia</p>
        </div>
      </div>
    </section>
  );
}