import React, { useState, useMemo, useCallback } from "react";
import type { IError, ISalary, ICalSalary } from "../types/interfaces";

export default function SalaryCalculator() {
  const [salary, setSalary] = useState(0);
  const [grossSalary, setGrossSalary] = useState(0);
  const [empName, setEmpName] = useState("");
  const [error, setError] = useState<IError>({});
  const formFieldInitialize = {
    employeeName: "",
    basicPay: "",
    hra: "",
    da: "",
    bonus: "",
    pfDeduction: "",
    tax: "",
  };
  const [formFields, setFormFields] = useState<ISalary>(formFieldInitialize);

  //Destructure from main form
  const { employeeName, basicPay, hra, da, bonus, pfDeduction, tax } =
    formFields;
  const validation = () => {
    const errors: IError = {};
    if (employeeName.trim() === "") errors.employeeName = "Enter your name!";
    if (Number(basicPay) < 1000)
      errors.basicPay = "Enter salary amount greater than 1000!";
    if (Number(hra) < 0) errors.hra = "Invalid number!";
    if (Number(da) < 0) errors.da = "Invalid number!";
    if (Number(bonus) < 0) errors.bonus = "Invalid number!";
    if (Number(pfDeduction) < 0 || Number(pfDeduction) > 12)
      errors.pfDeduction = "Value should be between 0 to 12!";
    if (Number(tax) < 0 || Number(tax) > 30)
      errors.tax = "Value should be between 0 to 30!";
    return errors;
  };

  //custom data type number convert model for business calculation
  const buildSalaryCalcModel = useCallback((form: ISalary): ICalSalary => {
    return {
      employeeName: form.employeeName,
      basicPay: Number(form.basicPay) || 0,
      hra: Number(form.hra) || 0,
      da: Number(form.da) || 0,
      bonus: Number(form.bonus) || 0,
      pfDeduction: Number(form.pfDeduction) || 0,
      tax: Number(form.tax) || 0,
    };
  }, []);

  const businessModel = buildSalaryCalcModel(formFields);
  const calGrossSalary = useMemo(() => {
    const { basicPay, hra, da, bonus } = businessModel;
    return (
      basicPay +
      (basicPay * hra) / 100 +
      (basicPay * da) / 100 +
      (basicPay * bonus) / 100
    );
  }, [basicPay, hra, da, bonus]);

  const calNetSalary = useMemo(() => {
    const { basicPay, pfDeduction, tax } = businessModel;
    return (
      calGrossSalary - ((basicPay * pfDeduction) / 100 + (basicPay * tax) / 100)
    );
  }, [calGrossSalary, pfDeduction, tax]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError((prev) => ({
      ...prev,
      [name]: value === "" ? "please enter valid details!" : "",
    }));
    if (name === "employeeName") {
      setEmpName(value);
    }
  }, []);

  const handleSubmit = useCallback(
    (e: React.SyntheticEvent) => {
      e.preventDefault();
      const errors = validation();
      setError(errors);
      if (Object.keys(errors).length > 0) return;
      setSalary(calNetSalary);
      setGrossSalary(calGrossSalary);
    },
    [calGrossSalary, calNetSalary]
  );

  return (
    <>
      <div className="max-w-2xl w-full mx-auto bg-gray-50 rounded-md shadow-lg p-4 my-4">
        <h1 className="text-3xl font-bold text-center my-4">
          Salary Calculator
        </h1>
        <p className="text-[16px] my-2">{`Name: ${empName}`}</p>
        <p className="text-[16px] my-2">{`Basic Pay: ${businessModel.basicPay}`}</p>
        <p className="text-[16px] my-2">{`Hra: ${businessModel.hra}`}%</p>
        <p className="text-[16px] my-2">{`Da: ${businessModel.da}`}%</p>
        <p className="text-[16px] my-2">{`Bonus: ${businessModel.bonus}`}%</p>
        <p className="text-[16px] my-2">{`Pf Deduction: ${businessModel.pfDeduction}`}%</p>
        <p className="text-[16px] my-2">{`Tax: ${businessModel.tax}`}%</p>
        <p className="text-[16px] font-semibold text-red-600 my-2">
          {`Gross Salary: ₹${grossSalary.toFixed(2)}`}
        </p>
        <p className="text-[16px] font-semibold text-green-600 my-2">
          {`Net Salary: ₹${salary.toFixed(2)}`}
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-4">
          Enter Details To Get Salary
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Employee Name */}
          <div>
            <label className="block mb-1 font-medium">Employee Name</label>
            <input
              type="text"
              name="employeeName"
              value={formFields.employeeName}
              onChange={handleChange}
              placeholder="Enter Employee Name"
              className={`w-full border rounded-md p-2 outline-none
        ${error.employeeName ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.employeeName && (
              <p className="text-red-500 text-sm mt-1">{error.employeeName}</p>
            )}
          </div>

          {/* Basic Pay */}
          <div>
            <label className="block mb-1 font-medium">Basic Pay (₹)</label>
            <input
              type="number"
              name="basicPay"
              value={formFields.basicPay}
              onChange={handleChange}
              placeholder="Enter Basic Pay"
              className={`w-full border rounded-md p-2 outline-none
        ${error.basicPay ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.basicPay && (
              <p className="text-red-500 text-sm mt-1">{error.basicPay}</p>
            )}
          </div>

          {/* HRA */}
          <div>
            <label className="block mb-1 font-medium">HRA (%)</label>
            <input
              type="number"
              name="hra"
              value={formFields.hra}
              onChange={handleChange}
              placeholder="Enter HRA %"
              className={`w-full border rounded-md p-2 outline-none
        ${error.hra ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.hra && (
              <p className="text-red-500 text-sm mt-1">{error.hra}</p>
            )}
          </div>

          {/* DA */}
          <div>
            <label className="block mb-1 font-medium">DA (%)</label>
            <input
              type="number"
              name="da"
              value={formFields.da}
              onChange={handleChange}
              placeholder="Enter DA %"
              className={`w-full border rounded-md p-2 outline-none
        ${error.da ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.da && (
              <p className="text-red-500 text-sm mt-1">{error.da}</p>
            )}
          </div>

          {/* Bonus */}
          <div>
            <label className="block mb-1 font-medium">Bonus (%)</label>
            <input
              type="number"
              name="bonus"
              value={formFields.bonus}
              onChange={handleChange}
              placeholder="Enter Bonus %"
              className={`w-full border rounded-md p-2 outline-none
        ${error.bonus ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.bonus && (
              <p className="text-red-500 text-sm mt-1">{error.bonus}</p>
            )}
          </div>

          {/* PF */}
          <div>
            <label className="block mb-1 font-medium">
              PF Deduction (%) | Range (0-12)
            </label>
            <input
              type="number"
              name="pfDeduction"
              value={formFields.pfDeduction}
              onChange={handleChange}
              placeholder="Enter PF %"
              className={`w-full border rounded-md p-2 outline-none
        ${error.pfDeduction ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.pfDeduction && (
              <p className="text-red-500 text-sm mt-1">{error.pfDeduction}</p>
            )}
          </div>

          {/* Tax */}
          <div>
            <label className="block mb-1 font-medium">
              Tax (%) | Range (0-30)
            </label>
            <input
              type="number"
              name="tax"
              value={formFields.tax}
              onChange={handleChange}
              placeholder="Enter Tax %"
              className={`w-full border rounded-md p-2 outline-none
        ${error.tax ? "border-red-500" : "border-gray-300"}
      `}
            />
            {error.tax && (
              <p className="text-red-500 text-sm mt-1">{error.tax}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-[90%] block mx-auto bg-blue-600 text-white py-2 rounded-md
             hover:bg-blue-700 hover:scale-105 transition delay-100"
          >
            Calculate Salary
          </button>
        </form>
      </div>
    </>
  );
}
