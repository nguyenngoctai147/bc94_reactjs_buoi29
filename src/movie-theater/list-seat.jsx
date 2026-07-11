import React from "react";
import Seat from "./seat";
import { useSelector } from "react-redux";

export default function ListSeat() {
  const listseat = useSelector((state) => state.bookingSeatSlice.listSeat);
  const [listSeatRowFirst, ...restListRowSeat] = listseat;

  const renderNumberPosition = () => {
    return listSeatRowFirst.danhSachGhe.map((item) => {
      return <th key={item.soGhe}>{item.soGhe}</th>;
    });
  };

  const renderListSeat = () => {
    return restListRowSeat.map((item) => (
      <Seat key={item.hang} listData={item} />
    ));
  };

  return (
    <table>
      <thead>
        <tr>
          <th></th>
          {renderNumberPosition()}
        </tr>
      </thead>
      <tbody>{renderListSeat()}</tbody>
    </table>
  );
}
