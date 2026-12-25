import { convertImageBlob } from "../lib/convert";
import { ImageMode, OutputMode } from "../lib/enums";

test.each([
    ["logo-wp", "logo_wp"],
    ["a-b-c", "a_b_c"],
    ["logo_wp", "logo_wp"],
    ["logo", "logo"],
    ["my_test-img", "my_test_img"]
])("generate valid C identifiers for %s", async (outName, expected) => {
    const output = await convertImageBlob(new Uint8Array([1, 2]), {
        cf: ImageMode.CF_RAW,
        outputFormat: OutputMode.C,
        outName
    });

    expect(output).toContain(
        "#define LV_ATTRIBUTE_IMG_" + expected.toUpperCase()
    );
    expect(output).toContain("uint8_t " + expected + "_map[]");
    expect(output).toContain("const lv_img_dsc_t " + expected + " =");
    expect(output).toContain(".data = " + expected + "_map,");
});
