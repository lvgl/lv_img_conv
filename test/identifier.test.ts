/* Tests that generated C identifiers are valid even for hyphenated names */

import { ImageMode, OutputMode } from "../lib/enums";
import { convert } from '../lib/cli_helpers';

test('sanitizes hyphens in generated C identifier', async() => {
    const cFile = await convert(__dirname + "/test.png", {
        binaryFormat: null,
        outputFormat: OutputMode.C,
        outName: "logo-wp",
        swapEndian: false,
        cf: ImageMode.CF_TRUE_COLOR
    }) as string;
    expect(cFile).toContain("LV_ATTRIBUTE_IMG_LOGO_WP");
    expect(cFile).toContain("uint8_t logo_wp_map[] = {");
    expect(cFile).toContain("const lv_image_dsc_t logo_wp = {");
    expect(cFile).not.toContain("logo-wp");
});
