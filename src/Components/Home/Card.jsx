import { use } from 'react';

const Card = ({ data }) => {
  const newdata = use(data);
  console.log(newdata)

  return (
    <>
      {newdata.slice(1,4).map((item) => (
        <div key={item._id} className="flex flex-col gap-4 w-full md:w-[calc(33.333%-1.5rem)]">
          {/* Image box */}
          <div className="h-48 rounded-2xl bg-black overflow-hidden">
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="flex-1 rounded-2xl bg-black p-8">
            <h2 className="text-2xl font-semibold text-white mb-3">
              {item.name}
            </h2>
          <p>
            {item.description}
          </p>
          </div>
        </div>
      ))}
    </>
  );
};

export default Card;