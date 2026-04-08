using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using DG.Tweening;

public class Food : MonoBehaviour
{
    public SpriteRenderer MySprite;

    private void Start()
    {
        MySprite= GetComponent<SpriteRenderer>();
    }
    public void Place()
    {
        Debug.LogError("Place");

        if (GameManager.instance.GameOver)
        {
            Debug.LogError("First Click");
            GameManager.instance.HandMotion.SetActive(false);
            GameManager.instance.GameOver=false;
            return;
        }
        GrillPlacement placement = GameManager.instance.FoundPlacement(this);
        if (placement != null)
        {
            Debug.LogError(placement.gameObject.name);

            GameManager.instance.MoveAllFood(transform.parent, transform.GetSiblingIndex());
            placement.Place(this);
        }
        else
        {
            Debug.LogError("placement mull ");

            transform.DOShakeRotation(0.5f,90,20,90,true).OnComplete(()=>transform.rotation=Quaternion.identity);
        }
    }

    void Update()
    {
        if (Input.GetMouseButtonDown(0))
        {
            Vector2 mousePos = Camera.main.ScreenToWorldPoint(Input.mousePosition);

            RaycastHit2D hit = Physics2D.Raycast(mousePos, Vector2.zero);

            if (hit.collider != null && hit.transform == transform)
            {
                Place();
            }
        }
    }
    public void OnMouseDown()
    {
      //  Place();
    }

    public void Init(Sprite sprite)
    {
        MySprite.sprite= sprite;
    }
}
