import clsx from "clsx";
const styles = [
  { name: "Casual", img: "casual.png", span: 4 },
  { name: "Formal", img: "formal.png", span: 5 },
  { name: "Party", img: "party.png", span: 5 },
  { name: "Gym", img: "gym.png", span: 4 },
];

const BrowseByStyle = () => {
  return (
    <section className="max-w-[1240px] mx-auto px-2 md:px-4 pt-8 sm:pt-20 font-satoshi">
      <div className="bg-gray-100 p-4 sm:p-10 rounded-3xl ">
        <h2 className="text-center text-2xl sm:text-4xl font-extrabold mb-5 sm:mb-9 font-integral">
          BROWSE BY DRESS STYLE
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-9 gap-4">
          {styles.map((style, index) => (
            <div
              key={index}
              className={clsx(
                "relative overflow-hidden rounded-2xl cursor-pointer",
                {
                  "col-span-2 sm:col-span-2 md:col-span-4": style.span === 4,
                  "col-span-2 sm:col-span-2 md:col-span-5": style.span === 5,
                }
              )}
            >
              <img
                src={`/public/assets/images/${style.img}`}
                alt={style.name}
                className="w-full h-48 md:h-64 object-cover"
              />
              <span
                className="absolute top-3 left-3 bg-white bg-opacity-70 px-3 py-1 rounded 
    text-sm sm:text-base md:text-lg lg:text-2xl font-bold"
              >
                {style.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseByStyle;
