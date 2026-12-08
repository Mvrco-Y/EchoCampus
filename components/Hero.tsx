export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold text-black dark:text-white mb-6">
          Titre de notre projet
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          Description courte de ce que fait notre projet.
        </p>
        
        <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Bouton d'action
        </button>
      </div>
    </section>
  );
}