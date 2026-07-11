import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { onHandleDeleteSeat } from "./slice";

export default function Cart() {
  const listCart = useSelector((state) => state.bookingSeatSlice.listCart);
  const disPatch = useDispatch();

  const renderListCart = () => {
    const result = listCart.map((item) => {
      return (
        <tr key={item.soGhe}>
          <td>{item.soGhe}</td>
          <td>{item.gia}</td>
          <td>
            <button
              onClick={() => disPatch(onHandleDeleteSeat(item.soGhe))}
              type="button"
              className="text-white bg-danger box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
            >
              Xóa
            </button>
          </td>
        </tr>
      );
    });
    return result;
  };

  const renderCalcSumPrice = () => {
    const sum = listCart.reduce((acc, item) => acc + item.gia, 0);
    return (
      <tr>
        <td>{sum}</td>
      </tr>
    );
  };

  return (
    <div className="displayerBoxes txt-center" style={{ overflowX: "auto" }}>
      <table className="Displaytable w3ls-table" width="100%">
        <thead>
          <tr>
            <th>Số ghế</th>
            <th>Giá</th>
            <th>Hủy</th>
          </tr>
        </thead>
        <tbody>
          {/* <tr>
            <td>
              <textarea id="nameDisplay" defaultValue={""} />
            </td>
            <td>
              <textarea id="NumberDisplay" defaultValue={""} />
            </td>
            <td>
              <textarea id="seatsDisplay" defaultValue={""} />
            </td>
          </tr> */}
          {renderListCart()}
        </tbody>
      </table>
      <table className="Displaytable w3ls-table" width="100%">
        <thead>
          <tr>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>{renderCalcSumPrice()}</tbody>
      </table>
    </div>
  );
}
