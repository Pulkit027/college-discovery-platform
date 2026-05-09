import colleges from "../../../data/colleges";

export default async function CollegeDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const college = colleges.find(
    (c) => String(c.id) === id
  );

  if (!college) {
    return <div>College not found</div>;
  }

  return (
    <div className="p-8">
      <img
        src={college.image}
        alt={college.name}
        className="w-full h-80 object-cover rounded-xl"
      />

      <h1 className="text-4xl font-bold mt-6">
        {college.name}
      </h1>

      <p className="mt-2 text-xl">
        Location: {college.location}
      </p>

      <p className="text-xl">
        Fees: ₹{college.fees}
      </p>

      <p className="text-xl">
        Placements: {college.placements}
      </p>

      <p className="text-xl">
        Rating: ⭐ {college.rating}
      </p>

      <div className="mt-6">
        <h2 className="text-2xl font-bold mb-2">
          Courses Offered
        </h2>

        <ul className="list-disc ml-6 text-lg">
          {college.courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}