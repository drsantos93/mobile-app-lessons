import { NativeTabs } from "expo-router/build/native-tabs/NativeTabs.js";

const items = [
    {
        page: "index",
        title: "Tab Page 1", // omit if you want for icon only tab
        sf: {default: "house", selected: "house.fill"}, // ios
        md: {default: "home", selected:"cottage"}, // android
    },
    {
        page: "tab-page-2",
        title: "Tab Page 2", // omit if you want for icon only tab
        sf: {default: "info.circle", selected: "info.circle.fill"}, // ios
        md: {default: "info_i", selected:"info"}, // android
    }
]

// export default function for layouts
export default function Tabs() {
    return (
        // NativeTabs has no headers
        <NativeTabs>
            {/* Each item is NativeTabs.Trigger. Need to loop to avoid too many components in code. */}
            {
                items.map((item, index) => (
                    <NativeTabs.Trigger key={index} name={item.page}>
                        <NativeTabs.Trigger.Icon sf={item.sf} md={item.md} />
                        <NativeTabs.Trigger.Label>{item.title}</NativeTabs.Trigger.Label>
                    </NativeTabs.Trigger>
                ))
            }
        </NativeTabs>
    )
}