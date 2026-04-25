import Image from "next/image";

export default function About() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">About Trainer</h1>

      <Image
        src="/fitness.jpg"
        alt="Trainer"
        width={300}
        height={200}
        className="mx-auto rounded-lg mb-4"
      />

      <p className="text-gray-600 max-w-xl mx-auto">
        I am a certified fitness trainer with 5+ years of experience helping
        people achieve their dream body. I specialize in strength training,
        weight loss, and nutrition planning.
      </p>

    </div>
  );
}