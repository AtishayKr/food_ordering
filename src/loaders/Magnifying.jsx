import { MagnifyingGlass } from "react-loader-spinner";

function Magnifying() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <MagnifyingGlass
        visible={true}
        height="100"
        width="100"
        ariaLabel="magnifying-glass-loading"
        wrapperStyle={{}}
        wrapperClass="magnifying-glass-wrapper"
        glassColor="#c0efff"
        color="#000000"
      />
    </div>
  );
}

export default Magnifying;
