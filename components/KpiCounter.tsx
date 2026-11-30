"use client";
import React from "react";
import CountUp from "react-countup";

type kpiPropsType = {
  number: number;
  decimals?: number;
  beforeNumber?: string;
  afterNumber?: string;
  title: string;
  size?: string;
  color?: string;
};

const KpiCounter = (props: kpiPropsType) => {
  const colorClass = props.color ?? "text-primaryAccent";
  const decimals =
    props.decimals ?? (String(props.number).split(".")[1]?.length ?? 0);
  let kpiLg = (
    <div className="text-center border border-white rounded-3xl py-4 md:py-6 px-4 w-[20rem]">
      <p className={`text-6xl md:text-8xl font-bold ${colorClass} mb-2`}>
        {props.beforeNumber}
        <CountUp
          enableScrollSpy={true}
          scrollSpyOnce={true}
          start={0}
          end={props.number}
          decimals={decimals}
          duration={2}
        />
        {props.afterNumber}
      </p>
      <p className="font-bold">{props.title}</p>
    </div>
  );
  let kpiSm = (
    <div className="text-center border border-white rounded-2xl py-1 md:py-2 px-3 w-[15ch]">
      <p className={`text-1xl md:text-2xl font-bold ${colorClass} mb-2`}>
        {props.beforeNumber}
        <CountUp
          enableScrollSpy={true}
          scrollSpyOnce={true}
          start={0}
          end={props.number}
          decimals={decimals}
          duration={2}
        />
        {props.afterNumber}
      </p>
      <p className="font-bold">{props.title}</p>
    </div>
  );
  let kpi = props.size === "lg" ? kpiLg : kpiSm;
  return kpi;
};

export default KpiCounter;
