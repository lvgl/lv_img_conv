
/**
 * Rounds equivalently to PHP_ROUND_HALF_UP in PHP.
 * @param n input number
 * @returns rounded result
 */
export function round_half_up(n: number): number {
    if(n < 0) {
        /* Ugly hack that makes sure -1.5 rounds to -2 */
        n -= 0.0000001;
    }
    return Math.round(n);
}

export function str_pad(str: string, n: number, padding: string, left?: boolean): string {
    if(left) {
        return str.padStart(n, padding);
    } else
        return str.padEnd(n, padding);
}

export function dechex(n: number): string {
    return n.toString(16);
}

/**
 * Turns a file name into a valid C identifier.
 * Characters that are not allowed in a C identifier (such as hyphens,
 * spaces, or dots) are replaced with underscores, and a leading digit
 * is prefixed with an underscore.
 * @param name input file name
 * @param usedNames optional set of identifiers already assigned;
 *   if provided, ensures the returned identifier is unique among them
 * @returns a valid C identifier (or a unique one if usedNames is given)
 */
export function toCIdentifier(name: string, usedNames?: Set<string>): string {
    let identifier = name.replace(/[^A-Za-z0-9_]/g, '_');
    if(['auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long', 'register', 'restrict', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while', '_Alignas', '_Alignof', '_Atomic', '_Bool', '_Complex', '_Generic', '_Imaginary', '_Noreturn', '_Static_assert', '_Thread_local'].includes(identifier))
        identifier = 'image_' + identifier;
    if(identifier.length == 0)
        return 'image';
    if(/^[0-9]/.test(identifier))
        identifier = '_' + identifier;
    if(usedNames) {
        let counter = 1;
        let base = identifier;
        while(usedNames.has(identifier)) {
            identifier = base + '_' + counter;
            counter++;
        }
        usedNames.add(identifier);
    }
    return identifier;
}