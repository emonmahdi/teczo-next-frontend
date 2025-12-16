export default function CardGrid() {
  const cards = [
    { title: "Users", value: "1,245", color: "bg-blue-500" },
    { title: "Orders", value: "845", color: "bg-green-500" },
    { title: "Revenue", value: "$12.4k", color: "bg-amber-500" },
    { title: "Growth", value: "+18%", color: "bg-purple-500" },
  ];

  return (
    <section className="container px-4 py-8">
      {/* Grid Container */}
      <div
        className="
          grid 
          grid-cols-1 
          md:grid-cols-2 
          lg:grid-cols-3 
          xl:grid-cols-4 
          gap-6
          max-w-7xl 
          mx-auto
        "
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className="
                bg-white 
                rounded-xl 
                shadow-md 
                p-6
                flex 
                items-center 
                justify-between
                hover:shadow-lg 
                transition 
                duration-300
              "
          >
            {/* Text */}
            <div>
              <p className="text-sm text-gray-500">{card.title}</p>
              <h2 className="text-2xl font-bold mt-1">{card.value}</h2>
            </div>

            {/* Icon Circle */}
            <div
              className={`
                  ${card.color}
                  w-12 h-12
                  rounded-full
                  flex items-center justify-center
                  text-white
                  text-lg
                  font-bold
                `}
            >
              %
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
