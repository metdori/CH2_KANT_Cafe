console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

// 연령별 기본 요금
function getBaseFee(age) {
    if (Number.isNaN(age)) return null;

    if (age <= 19) {
        return 40000;
    } else if (age <= 64) {
        return 60000;
    } else {
        return 30000;
    }
}