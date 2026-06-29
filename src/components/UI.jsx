// import { atom, useAtom } from "jotai";
// import { useEffect } from "react";

// const pictures = [
//   "DSC00680",
//   "DSC00933",
//   "DSC00966",
//   "DSC00983",
//   "DSC01011",
//   "DSC01040",
//   "DSC01064",
//   "DSC01071",
//   "DSC01103",
//   "DSC01145",
//   "DSC01420",
//   "DSC01461",
//   "DSC01489",
//   "DSC02031",
//   "DSC02064",
//   "DSC02069",
// ];

// export const pageAtom = atom(0);
// export const pages = [
//   {
//     front: "book-cover",
//     back: pictures[0],
//   },
// ];
// for (let i = 1; i < pictures.length - 1; i += 2) {
//   pages.push({
//     front: pictures[i % pictures.length],
//     back: pictures[(i + 1) % pictures.length],
//   });
// }

// pages.push({
//   front: pictures[pictures.length - 1],
//   back: "book-back",
// });

// export const UI = () => {
//   const [page, setPage] = useAtom(pageAtom);

//   useEffect(() => {
//     const audio = new Audio("/audios/page-flip-01a.mp3");
//     audio.play();
//   }, [page]);

//   return (
//     <>
//       <main className=" pointer-events-none select-none z-10 fixed  inset-0  flex justify-between flex-col">
//         <a
//           className="pointer-events-auto mt-10 ml-10"
//           href="https://lessons.wawasensei.dev/courses/react-three-fiber">
//           <img className="w-20" src="/images/wawasensei-white.png" />
//         </a>
//         <div className="w-full overflow-auto pointer-events-auto flex justify-center">
//           <div className="overflow-auto flex items-center gap-4 max-w-full p-10">
//             {[...pages].map((_, index) => (
//               <button
//                 key={index}
//                 className={`border-transparent hover:border-white transition-all duration-300  px-4 py-3 rounded-full  text-lg uppercase shrink-0 border ${
//                   index === page
//                     ? "bg-white/90 text-black"
//                     : "bg-black/30 text-white"
//                 }`}
//                 onClick={() => setPage(index)}>
//                 {index === 0 ? "Cover" : `Page ${index}`}
//               </button>
//             ))}
//             <button
//               className={`border-transparent hover:border-white transition-all duration-300  px-4 py-3 rounded-full  text-lg uppercase shrink-0 border ${
//                 page === pages.length
//                   ? "bg-white/90 text-black"
//                   : "bg-black/30 text-white"
//               }`}
//               onClick={() => setPage(pages.length)}>
//               Back Cover
//             </button>
//           </div>
//         </div>
//       </main>

//       <div className="fixed inset-0 flex items-center -rotate-2 select-none">
//         <div className="relative">
//           <div className="bg-white/0  animate-horizontal-scroll flex items-center gap-8 w-max px-8">
//             <h1 className="shrink-0 text-white text-10xl font-black ">
//               Wawa Sensei
//             </h1>
//             <h2 className="shrink-0 text-white text-8xl italic font-light">
//               React Three Fiber
//             </h2>
//             <h2 className="shrink-0 text-white text-12xl font-bold">
//               Three.js
//             </h2>
//             <h2 className="shrink-0 text-transparent text-12xl font-bold italic outline-text">
//               Ultimate Guide
//             </h2>
//             <h2 className="shrink-0 text-white text-9xl font-medium">
//               Tutorials
//             </h2>
//             <h2 className="shrink-0 text-white text-9xl font-extralight italic">
//               Learn
//             </h2>
//             <h2 className="shrink-0 text-white text-13xl font-bold">
//               Practice
//             </h2>
//             <h2 className="shrink-0 text-transparent text-13xl font-bold outline-text italic">
//               Creative
//             </h2>
//           </div>
//           <div className="absolute top-0 left-0 bg-white/0 animate-horizontal-scroll-2 flex items-center gap-8 px-8 w-max">
//             <h1 className="shrink-0 text-white text-10xl font-black ">
//               Wawa Sensei
//             </h1>
//             <h2 className="shrink-0 text-white text-8xl italic font-light">
//               React Three Fiber
//             </h2>
//             <h2 className="shrink-0 text-white text-12xl font-bold">
//               Three.js
//             </h2>
//             <h2 className="shrink-0 text-transparent text-12xl font-bold italic outline-text">
//               Ultimate Guide
//             </h2>
//             <h2 className="shrink-0 text-white text-9xl font-medium">
//               Tutorials
//             </h2>
//             <h2 className="shrink-0 text-white text-9xl font-extralight italic">
//               Learn
//             </h2>
//             <h2 className="shrink-0 text-white text-13xl font-bold">
//               Practice
//             </h2>
//             <h2 className="shrink-0 text-transparent text-13xl font-bold outline-text italic">
//               Creative
//             </h2>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

import { atom, useAtom } from "jotai";
import { useEffect } from "react";

const pictures = [
  "img1",
  "img2",
  "img3",
  "img4",
  "img5",
  "img6",
  "img7",
  "img8",
  "img9",
  "img10",
  "img11",
  "img12",
  "img13",
  "img14",
  "img15",
  "img16",
];

export const pageAtom = atom(0);
export const pages = [{ front: "book-cover", back: pictures[0] }];
for (let i = 1; i < pictures.length - 1; i += 2) {
  pages.push({
    front: pictures[i % pictures.length],
    back: pictures[(i + 1) % pictures.length],
  });
}
pages.push({ front: pictures[pictures.length - 1], back: "book-back" });

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);

  useEffect(() => {
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.play();
  }, [page]);

  const isClosed = page === 0 || page === pages.length;

  return (
    <>
      {/* Hard vignette — corners and edges stay black */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, transparent 20%, rgba(0,0,0,0.88) 100%)",
        }}
      />

      {/* Top bar fade */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-28"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.95), transparent)",
        }}
      />

      {/* Bottom bar fade */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-36"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.98), transparent)",
        }}
      />

      <main className="pointer-events-none select-none z-10 fixed inset-0 flex flex-col justify-between">
        {/* Top bar */}
        <div className="flex items-center justify-between mt-8 mx-10">
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full"
              style={{
                background: "radial-gradient(circle, #e0bc68 0%, #7a5510 100%)",
                boxShadow: "0 0 10px rgba(200,160,60,0.55)",
              }}
            />
            <span
              className="text-xs uppercase tracking-[0.32em]"
              style={{ color: "rgba(195,165,100,0.65)" }}>
              The Book
            </span>
          </div>

          <span
            className="text-xs uppercase tracking-widest transition-all duration-700"
            style={{
              color: isClosed
                ? "rgba(160,130,70,0.4)"
                : "rgba(200,168,100,0.75)",
            }}>
            {isClosed ? "Click to open" : `Page ${page} of ${pages.length}`}
          </span>
        </div>

        {/* Bottom page nav */}
        <div className="w-full overflow-auto pointer-events-auto flex justify-center pb-8">
          <div className="overflow-auto flex items-center gap-2 max-w-full px-8">
            <button
              onClick={() => setPage(0)}
              style={{
                background:
                  page === 0 ? "rgba(190,148,58,0.14)" : "rgba(0,0,0,0.65)",
                border:
                  page === 0
                    ? "1px solid rgba(190,148,58,0.52)"
                    : "1px solid rgba(255,255,255,0.07)",
                color: page === 0 ? "#e2c87a" : "rgba(255,255,255,0.28)",
                backdropFilter: "blur(10px)",
              }}
              className="px-4 py-2 rounded-full text-xs uppercase tracking-widest shrink-0 transition-all duration-300">
              Cover
            </button>

            {[...pages].slice(1, -1).map((_, i) => {
              const index = i + 1;
              return (
                <button
                  key={index}
                  onClick={() => setPage(index)}
                  style={{
                    background:
                      page === index
                        ? "rgba(190,148,58,0.14)"
                        : "rgba(0,0,0,0.65)",
                    border:
                      page === index
                        ? "1px solid rgba(190,148,58,0.52)"
                        : "1px solid rgba(255,255,255,0.07)",
                    color:
                      page === index ? "#e2c87a" : "rgba(255,255,255,0.28)",
                    backdropFilter: "blur(10px)",
                  }}
                  className="px-4 py-2 rounded-full text-xs uppercase tracking-widest shrink-0 transition-all duration-300">
                  {index}
                </button>
              );
            })}

            <button
              onClick={() => setPage(pages.length)}
              style={{
                background:
                  page === pages.length
                    ? "rgba(190,148,58,0.14)"
                    : "rgba(0,0,0,0.65)",
                border:
                  page === pages.length
                    ? "1px solid rgba(190,148,58,0.52)"
                    : "1px solid rgba(255,255,255,0.07)",
                color:
                  page === pages.length ? "#e2c87a" : "rgba(255,255,255,0.28)",
                backdropFilter: "blur(10px)",
              }}
              className="px-4 py-2 rounded-full text-xs uppercase tracking-widest shrink-0 transition-all duration-300">
              Back
            </button>
          </div>
        </div>
      </main>
    </>
  );
};
