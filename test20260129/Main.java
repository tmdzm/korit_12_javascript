
import java.util.Arrays;

public class Main {

    public Main() {
    
      String raw = "A-101, C-150, B-203, D-301";

      // 1. 콤마 기준 분리
      String[] orders = raw.split(",");
      // 2. 앞뒤 공백 제거
      
      
      // 3. 배열 정렬 (오름차순)
      Arrays.sort(orders);

      // 4. 결과 출력
      for (String order : orders) {
      System.out.println(order);
      }
    
    }

  
}

/*

*/

/*



*/