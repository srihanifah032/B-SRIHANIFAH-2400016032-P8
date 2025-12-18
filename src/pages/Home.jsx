// src/pages/Home.jsx
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  const hobbies = [
    {
      image: "https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Bernyanyi",
      description: "Saya suka bernyanyi untuk mengekspresikan diri dan menghilangkan stres. Musik membuat saya lebih bersemangat untuk selalu beraktifitas."
    },
    {
      image: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Olahraga",
      description: "Saya rutin berolahraga untuk menjaga kesehatan tubuh."
    },
    {
      image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Makan",
      description: "Saya suka mencoba berbagai jenis makanan, terutama kuliner lokal. Bagi saya, makan bukan hanya kebutuhan tapi juga kenikmatan hidup."
    }
  ];

  return (
    <main className="container mx-auto px-6 py-12">
      <section id="about" className="flex flex-col md:flex-row items-center gap-8 mb-16">
        <img
          src="\src\assets\foto.jpg"
          alt="Profil Sri Hanifah"
          className="w-48 h-48 object-cover rounded-full shadow-lg"
        />
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold mb-3 text-blue-600">Halo, Saya Sri Hanifah</h2>
          <p className="text-gray-600 leading-relaxed">
            Saya adalah seorang <strong>mahasiswa</strong> sistem informasi di universitas ahmad dahlan angkatan 2024.
          </p>
        </div>
      </section>

      <section id="hobbies" className="mb-16">
        <h2 className="text-3xl font-semibold text-center text-blue-600 mb-10">Hobi Saya</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {hobbies.map((hobby, index) => (
            <ProjectCard
              key={index}
              image={hobby.image}
              title={hobby.title}
              description={hobby.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}