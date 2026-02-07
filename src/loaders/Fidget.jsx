import { FidgetSpinner } from 'react-loader-spinner'

function Fidget() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <FidgetSpinner
        visible={true}
        height="100"
        width="100"
        ariaLabel="fidget-spinner-loading"
        backgroundColor="#000000" // Black spinner background
      />
    </div>
  )
}

export default Fidget