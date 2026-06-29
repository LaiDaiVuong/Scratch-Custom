export const existsSync = () => false;
export const readFileSync = () => '';
export const readFile = (path, callback) => {
    // Return a mock error or empty data so it doesn't crash but skips
    callback(new Error("fs.readFile not supported in web mock"), null);
};

export default {
    existsSync,
    readFileSync,
    readFile
};
