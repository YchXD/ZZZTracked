"use client"

export default function Home() {
  return (
    <div className="flex flex-col flex-1 h-full items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-12 py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <h1 className="text-4xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            ZZZTracked Discord Widgets Preview
          </h1>
          <p className="flex gap-1">Using the public api from hoyolab <span className="text-neutral-400">(Hoyo dont ban my acc please)</span></p>
        </div>
        <div className="w-full">
          <div className="flex flex-col bg-[#1A1A1E] p-4 rounded-tl-2xl rounded-tr-2xl gap-2">
            <div className="flex justify-between">
              <p className="flex justify-items-center items-center gap-1">
                <img src="https://cdn.discordapp.com/app-icons/1521933942062715081/a75d31357dded16cb674ddacc52b95db.png" alt="Logo" className="aspect-square max-h-[16px]" /> ZZZTracked
              </p>
              <p className="font-bold text-lg px-2">. . .</p>
            </div>
            <div className="flex flex-row w-full items-center">
              <div className="flex flex-col w-full gap-1">
                <h1 className="text-2xl font-bold">
                  YchXD (Asia)
                </h1>
                <p className="text-neutral-400 flex gap-1">Level <span className="bg-[#2E2E33] px-4 w-5 h-5 rounded-full"></span></p>
                <p className="text-neutral-400 flex gap-1 items-center">UID:<span className="bg-[#2E2E33] px-4 w-25 h-5 rounded-full"></span></p>
                <p className="text-neutral-400"><span className="bg-[#2E2E33] px-20 h-5 rounded-full"></span></p>
              </div>
              <img src="https://cdn.discordapp.com/app-assets/1521933942062715081/1522108621885014097.webp" className="block max-w-full w-50 h-auto rounded-lg m-3 border-[1.9] border-neutral-700" alt="ZZZ" />
            </div>
          </div>
          <div className="w-full bg-[#2E2E33] px-1 py-[0.5]"></div>
          <div className="grid bg-[#1A1A1E] grid-cols-3 rounded-bl-2xl rounded-br-2xl">
            <div className="flex flex-col p-5">
              <p className="font-bold">Days Active</p>
              <p className="text-neutral-400 flex"><span className="bg-[#2E2E33] px-4 w-3 h-5 rounded-full"></span> Days</p>
            </div>
            <div className="flex flex-col p-5">
              <p className="font-bold">Achievements</p>
              <p className="text-neutral-400 flex"><span className="bg-[#2E2E33] px-4 w-10 h-5 rounded-full"></span></p>
            </div>
            <div className="flex flex-col p-5">
              <p className="font-bold">Agents Recruited</p>
              <p className="text-neutral-400"><span className="bg-[#2E2E33] px-4 w-10 h-5 rounded-full"></span></p>
            </div>
            <div className="flex flex-col p-5">
              <p className="font-bold">Reputation</p>
              <p className="text-neutral-400"><span className="bg-[#2E2E33] px-20 w-35 h-5 rounded-full"></span></p>
            </div>
            <div className="flex flex-col p-5">
              <p className="font-bold">Battery Charge</p>
              <p className="text-neutral-400"><span className="bg-[#2E2E33] px-9 w-16 h-5 rounded-full"></span></p>
            </div>
            <div className="flex flex-col p-5">
              <p className="font-bold">Bangboo Recruited</p>
              <p className="text-neutral-400"><span className="bg-[#2E2E33] px-4 w-10 h-5 rounded-full"></span></p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              href="https://github.com/YchXD/ZZZTracked"
            >
              Docs
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
