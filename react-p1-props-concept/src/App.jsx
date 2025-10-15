import Card from "./components/Card";

const App = () => {
  const list = [
    {
      id: 1,
      logo: "https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-512.png",
      name: "Amazon",
      time: "5 days ago",
      designation: "Senior UI/UX Designer",
      role: ["Part-Time", "Senior Level"],
      price: "120/hr",
      city: "Mumbai ,india",
    },
    {
      id: 2,
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
      name: "Google",
      time: "30 days ago",
      designation: "Graphic Designer",
      role: ["Part-Time", "Flexible Schedule"],
      price: "150-220K",
      city: "Kochi ,india",
    },

    {
      id: 3,
      logo: "https://static.vecteezy.com/system/resources/previews/012/660/867/non_2x/dribbble-logo-on-transparent-isolated-background-free-vector.jpg",
      name: "Dribble",
      time: "18 days ago",
      designation: "Senior Motion Designer",
      role: ["Contract", "Remote"],
      price: "85/hr",
      city: "Chennai ,india",
    },
    {
      id: 4,
      logo: "https://images.icon-icons.com/2429/PNG/512/figma_logo_icon_147289.png",
      name: "Figma",
      time: "5 days ago",
      designation: "UX Designer",
      role: ["Full-Time", "In office"],
      price: "200-250k",
      city: "Bangalore ,india",
    },
    {
      id: 5,
      logo: "https://images.icon-icons.com/2108/PNG/512/airbnb_icon_131000.png",
      name: "Airbnb",
      time: "5 days ago",
      designation: "Junior UI/UX Designer",
      role: ["Contract", "Remote"],
      price: "100/hr",
      city: "Delhi ,india",
    },
    {
      id: 6,
      logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      name: "Apple",
      time: "5 days ago",
      designation: "Graphic Designer",
      role: ["Full-Time", "Flexible Schedule"],
      price: "85-120k",
      city: "Kerela ,india",
    },
  ];
  return (
    <div className="parent">
      {list.map((item) => (
        <Card
          key={item.id}
          logo={item.logo}
          name={item.name}
          time={item.time}
          designation={item.designation}
          role={item.role}
          price={item.price}
          city={item.city}
        />
      ))}
    </div>
  );
};

export default App;
