

import { create } from 'zustand'
type ICategoryStore = {
    isactive: boolean;

    ubdataactive: (value: boolean) => void;

}
export const useBear = create<ICategoryStore>((ste) => ({
    isactive: false,
    ubdataactive: (value) => ste({ isactive: value })
}))