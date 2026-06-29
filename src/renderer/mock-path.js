export const resolve = (...args) => args.join('/');
export const join = (...args) => args.join('/');
export const basename = (path) => path.split(/[\\/]/).pop();

export default {
    resolve,
    join,
    basename
};
