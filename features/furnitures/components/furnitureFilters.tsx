"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxValue,
  useComboboxAnchor,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

type Material = {
  label: string;
  value: string;
};

export default function FurnitureFilters() {
  const materialAnchor = useComboboxAnchor();
  const styleAnchor = useComboboxAnchor();
  const [selectedMaterials, setSelectedMaterials] = useState<Material[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<Material[]>([]);

  const materials = [
    { label: "چرم", value: "leather" },
    { label: "مخمل", value: "velvet" },
    { label: "کتان", value: "linen" },
    { label: "بوکله", value: "boucle" },
    { label: "مازراتی", value: "mazerati" },
    { label: "شنل", value: "chenille" },
  ];

  const styles = [
    { label: "مدرن", value: "modern" },
    { label: "مینیمال", value: "minimal" },
    { label: "کلاسیک", value: "classic" },
    { label: "نئوکلاسیک", value: "neoclassical" },
    { label: "اسکاندیناوی", value: "scandinavian" },
    { label: "روستیک", value: "rustic" },
  ];

  return (
    <section className="lg:ml-10 py-10">
      <h3 className="mb-4 text-sm font-bold text-foreground">محدوده قیمت</h3>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-xs text-muted-foreground">
            از (تومان)
          </label>
          <input
            type="number"
            min={0}
            placeholder="۵,۰۰۰,۰۰۰"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-center text-xs outline-none transition focus:border-primary"
            onChange={(e) => {
              if (Number(e.target.value) < 0) {
                e.target.value = "0";
              }
            }}
          />
        </div>

        <div>
          <label className="mb-2 block text-xs text-muted-foreground">
            تا (تومان)
          </label>
          <input
            type="number"
            min={0}
            placeholder="۱۰۰,۰۰۰,۰۰۰"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-center text-xs outline-none transition focus:border-primary"
            onChange={(e) => {
              if (Number(e.target.value) < 0) {
                e.target.value = "0";
              }
            }}
          />
        </div>
      </div>

      <button
        type="button"
        className="mt-4 h-10 w-full rounded-md bg-primary text-sm font-medium text-white transition hover:bg-primary/90
          cursor-pointer"
      >
        نمایش نتایج
      </button>

      <div className="pt-5">
        <h3 className="mb-3 text-sm font-bold text-foreground">جنس پارچه</h3>

        <Combobox
          multiple
          autoHighlight
          items={materials}
          value={selectedMaterials}
          onValueChange={(value) => setSelectedMaterials(value)}
        >
          <ComboboxChips ref={materialAnchor} dir="rtl">
            <ComboboxValue>
              {(values: Material[]) => (
                <>
                  {values.map((value) => (
                    <ComboboxChip key={value.value}>{value.label}</ComboboxChip>
                  ))}

                  <ComboboxChipsInput placeholder="انتخاب جنس پارچه..." />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>

          <ComboboxContent anchor={materialAnchor} dir="rtl">
            <ComboboxEmpty>موردی پیدا نشد.</ComboboxEmpty>

            <ComboboxList>
              {(item: Material) => (
                <ComboboxItem key={item.value} value={item}>
                  {item.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>

      <div className="py-5">
        <h3 className="mb-3 text-sm font-bold text-foreground">سبک مبلمان</h3>

        <Combobox
          multiple
          autoHighlight
          items={styles}
          value={selectedStyles}
          onValueChange={(value) => setSelectedStyles(value)}
        >
          <ComboboxChips ref={styleAnchor} dir="rtl">
            <ComboboxValue>
              {(values) => (
                <>
                  {values.map((value: Material) => (
                    <ComboboxChip key={value.value}>{value.label}</ComboboxChip>
                  ))}

                  <ComboboxChipsInput placeholder="انتخاب سبک مبل..." />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={materialAnchor} dir="rtl">
            <ComboboxEmpty>موردی پیدا نشد.</ComboboxEmpty>

            <ComboboxList>
              {(item: Material) => (
                <ComboboxItem key={item.value} value={item}>
                  {item.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </section>
  );
}
