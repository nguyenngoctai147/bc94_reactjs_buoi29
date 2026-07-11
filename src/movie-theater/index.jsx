import ListSeat from "./list-seat";
import Cart from "./cart";

export default function MovieTheater() {
  return (
    <div>
      <h1>Movie Seat Selection</h1>
      <div className="container">
        <div className="w3ls-reg">
          {/* //input fields */}
          {/*-728x90-*/}
          {/* seat availabilty list */}
          <ul className="seat_w3ls">
            <li className="smallBox greenBox">Selected Seat</li>
            <li className="smallBox redBox">Reserved Seat</li>
            <li className="smallBox emptyBox">Empty Seat</li>
          </ul>
          {/* seat availabilty list */}
          {/* seat layout */}
          <div
            className="seatStructure txt-center"
            style={{ overflowX: "auto" }}
          >
            <p id="notification" />
            <ListSeat />
            <div className="screen">
              <h2 className="wthree">Screen this way</h2>
            </div>
          </div>
          {/* //seat layout */}
          {/* details after booking displayed here */}
          <Cart />
          {/* //details after booking displayed here */}
        </div>
      </div>
      {/*-728x90-*/}
      <div className="copy-wthree">
        <p>
          © 2018 Movie Seat Selection . All Rights Reserved | Design by
          <a href="https://w3layouts.com/" target="_blank">
            W3layouts
          </a>
        </p>
      </div>
    </div>
  );
}
