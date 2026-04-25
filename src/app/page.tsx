import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center text-center p-6">

      <h1 className="text-4xl font-bold mb-4">
        Transform Your Body 💪
      </h1>

      <p className="text-gray-600 mb-6 max-w-md">
        Join FitLife and start your fitness journey today with expert guidance.
      </p>

      <Image
        src="/fitness.jpg"
        alt="Fitness"
        width={500}
        height={300}
        className="rounded-lg"
      />

      <button className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-gray-800">
        Get Started
      </button>

    </div>
  );
}