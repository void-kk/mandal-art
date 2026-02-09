import MandalartBoard from "@/components/MandalartBoard";

export default function Home() {
  return (
    <main className="min-h-screen py-8 sm:py-12 bg-gray-50 flex flex-col items-center">
      <header className="mb-8 text-center px-4">
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3 tracking-tight">
          Mandal<span className="text-blue-600">-</span>Art
        </h1>
        <p className="text-gray-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          오타니 쇼헤이의 목표 달성법, 만다라트 계획표로 당신의 꿈을 구체화하세요.
        </p>
      </header>

      <MandalartBoard />

      <footer className="mt-12 text-gray-400 text-sm text-center px-4 pb-8">
        <p>© {new Date().getFullYear()} Mandal-Art. All rights reserved.</p>
      </footer>
    </main>
  );
}
