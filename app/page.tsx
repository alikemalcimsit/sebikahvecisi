import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <main className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
          Yakında Hizmetinizde
        </h1>

        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
          Sizin için harika şeyler hazırlıyoruz. Çok yakında buradayız!
        </p>

        <div className="space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="w-3 h-3 animate-bounce bg-blue-500 rounded-full delay-100"></div>
            <div className="w-3 h-3 animate-bounce bg-purple-500 rounded-full delay-200"></div>
            <div className="w-3 h-3 animate-bounce bg-pink-500 rounded-full delay-300"></div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a
              href="https://www.instagram.com/sebikahvecisi/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Bize Ulaşın
            </a>

            <a
              href="#"
              className="px-8 py-3 rounded-full border-2 border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-500 transition-colors"
            >
              Bilgi Alın
            </a>
          </div>
        </div>
      </main>

      <footer className="mt-16 text-sm text-gray-500 dark:text-gray-400">
        <p>© 2025 Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
