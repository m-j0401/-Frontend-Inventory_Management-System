import useAuth from "../hooks/useAuth";

const Navbar = () => {

  const { logout } =
    useAuth();

  return (

    <header
      className="
      bg-white
      shadow
      px-6
      py-4
      flex
      justify-between
      items-center"
    >

      <h1
        className="
        text-xl
        font-bold"
      >
        Inventory System
      </h1>

      <button
        onClick={logout}
        className="
        bg-red-500
        text-white
        px-4
        py-2
        rounded"
      >
        Logout
      </button>

    </header>
  );
};

export default Navbar;