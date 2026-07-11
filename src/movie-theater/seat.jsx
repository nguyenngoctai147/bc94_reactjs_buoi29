import React from "react";
import { useDispatch } from "react-redux";
import { onHandleSelectedSeat } from "./slice";

export default function Seat(props) {
  const { listData } = props;
  const disPatch = useDispatch();

  const renderListSeatRow = () => {
    return listData.danhSachGhe.map((item) => {
      return (
        <td key={item.soGhe}>
          <input
            onChange={() => disPatch(onHandleSelectedSeat(item.soGhe))}
            type="checkbox"
            className="seats"
            defaultValue={item.soGhe}
            checked={item.selected || false}
            disabled={item.daDat}
          />
        </td>
      );
    });
  };
  return (
    <tr>
      <td>{listData.hang}</td>
      {renderListSeatRow()}
    </tr>
  );
}
